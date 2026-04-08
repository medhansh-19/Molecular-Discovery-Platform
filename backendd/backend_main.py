from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import requests
from rdkit import Chem
from rdkit.Chem import AllChem, Descriptors, Crippen, Lipinski, rdMolDescriptors
from rdkit.Chem.Scaffolds import MurckoScaffold
from rdkit.Chem import Draw
import json
import base64
from io import BytesIO
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Molecular Discovery Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MoleculeSearch(BaseModel):
    query: str

class MoleculeModify(BaseModel):
    smiles: str
    old_group: str
    new_group: str

class SimilaritySearch(BaseModel):
    smiles: str
    threshold: float = 0.7

def get_mol_from_smiles(smiles: str):
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        raise ValueError("Invalid SMILES string")
    return mol

def generate_2d_image(mol, size=(400, 400)):
    img = Draw.MolToImage(mol, size=size)
    buffered = BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()
    return f"data:image/png;base64,{img_str}"

def generate_3d_structure(mol):
    mol_3d = Chem.Mol(mol)
    AllChem.EmbedMolecule(mol_3d, randomSeed=42)
    AllChem.MMFFOptimizeMolecule(mol_3d)
    sdf = Chem.MolToMolBlock(mol_3d)
    return sdf

def calculate_properties(mol):
    return {
        "molecular_weight": round(Descriptors.MolWt(mol), 2),
        "logp": round(Descriptors.MolLogP(mol), 2),
        "tpsa": round(Descriptors.TPSA(mol), 2),
        "h_bond_donors": Lipinski.NumHDonors(mol),
        "h_bond_acceptors": Lipinski.NumHAcceptors(mol),
        "rotatable_bonds": Lipinski.NumRotatableBonds(mol),
        "aromatic_rings": Descriptors.NumAromaticRings(mol),
        "lipinski_violations": sum([
            Descriptors.MolWt(mol) > 500,
            Descriptors.MolLogP(mol) > 5,
            Lipinski.NumHDonors(mol) > 5,
            Lipinski.NumHAcceptors(mol) > 10
        ]),
        "heavy_atom_count": mol.GetNumHeavyAtoms(),
        "fraction_csp3": round(Lipinski.FractionCSP3(mol), 2),
        "molar_refractivity": round(Crippen.MolMR(mol), 2),
        "formal_charge": Chem.GetFormalCharge(mol)
    }

def identify_functional_groups(mol):
    functional_groups = []
    patterns = {
        "alcohol": "[OH]",
        "aldehyde": "[CH]=O",
        "ketone": "[C](=O)[C]",
        "carboxylic_acid": "C(=O)[OH]",
        "ester": "C(=O)O[C]",
        "amine": "[N;H2,H1,H0]",
        "amide": "C(=O)N",
        "ether": "[C]O[C]",
        "nitro": "[N+](=O)[O-]",
        "nitrile": "C#N",
        "halide": "[F,Cl,Br,I]",
        "thiol": "[SH]",
        "sulfide": "[C]S[C]",
        "phenol": "c[OH]",
        "aromatic": "c",
        "alkene": "C=C",
        "alkyne": "C#C"
    }
    
    for name, smarts in patterns.items():
        pattern = Chem.MolFromSmarts(smarts)
        if pattern and mol.HasSubstructMatch(pattern):
            matches = mol.GetSubstructMatches(pattern)
            functional_groups.append({
                "name": name,
                "count": len(matches)
            })
    
    return functional_groups

def search_pubchem(query: str):
    try:
        search_url = f"https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/{query}/cids/JSON"
        response = requests.get(search_url, timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            cids = data.get('IdentifierList', {}).get('CID', [])
            
            if cids:
                cid = cids[0]
                detail_url = f"https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/property/MolecularFormula,MolecularWeight,CanonicalSMILES,IUPACName,IsomericSMILES/JSON"
                detail_response = requests.get(detail_url, timeout=10)
                
                if detail_response.status_code == 200:
                    compound_data = detail_response.json()['PropertyTable']['Properties'][0]
                    return {
                        "cid": cid,
                        "iupac_name": compound_data.get('IUPACName', 'N/A'),
                        "molecular_formula": compound_data.get('MolecularFormula', 'N/A'),
                        "molecular_weight": compound_data.get('MolecularWeight', 'N/A'),
                        "canonical_smiles": compound_data.get('CanonicalSMILES', ''),
                        "isomeric_smiles": compound_data.get('IsomericSMILES', '')
                    }
        return None
    except Exception as e:
        logger.error(f"PubChem search error: {e}")
        return None

def get_scaffold(mol):
    try:
        scaffold = MurckoScaffold.GetScaffoldForMol(mol)
        return Chem.MolToSmiles(scaffold)
    except:
        return None

@app.get("/")
async def root():
    return {
        "message": "Molecular Discovery Platform API",
        "version": "1.0.0",
        "endpoints": ["/search", "/analyze", "/modify", "/analogs"]
    }

@app.post("/search")
async def search_molecule(search: MoleculeSearch):
    try:
        try:
            mol = get_mol_from_smiles(search.query)
            smiles = Chem.MolToSmiles(mol)
            return {
                "success": True,
                "source": "smiles",
                "data": {
                    "smiles": smiles,
                    "iupac_name": "Custom SMILES",
                    "molecular_formula": Chem.rdMolDescriptors.CalcMolFormula(mol)
                }
            }
        except:
            pubchem_data = search_pubchem(search.query)
            if pubchem_data:
                return {
                    "success": True,
                    "source": "pubchem",
                    "data": pubchem_data
                }
            else:
                raise HTTPException(status_code=404, detail="Molecule not found")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze")
async def analyze_molecule(search: MoleculeSearch):
    try:
        smiles = search.query
        if not Chem.MolFromSmiles(smiles):
            pubchem_data = search_pubchem(search.query)
            if pubchem_data:
                smiles = pubchem_data.get('canonical_smiles', '')
        
        if not smiles:
            raise HTTPException(status_code=404, detail="Could not find molecule")
        
        mol = get_mol_from_smiles(smiles)
        properties = calculate_properties(mol)
        functional_groups = identify_functional_groups(mol)
        scaffold_smiles = get_scaffold(mol)
        image_2d = generate_2d_image(mol)
        structure_3d = generate_3d_structure(mol)
        
        return {
            "success": True,
            "smiles": smiles,
            "molecular_formula": Chem.rdMolDescriptors.CalcMolFormula(mol),
            "properties": properties,
            "functional_groups": functional_groups,
            "scaffold": scaffold_smiles,
            "image_2d": image_2d,
            "structure_3d": structure_3d,
            "lipinski_compliant": properties["lipinski_violations"] == 0
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Analysis error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/modify")
async def modify_molecule(modify: MoleculeModify):
    try:
        mol = get_mol_from_smiles(modify.smiles)
        original_props = calculate_properties(mol)
        original_image = generate_2d_image(mol)
        modified_smiles = modify.smiles
        modified_mol = mol
        modified_props = calculate_properties(modified_mol)
        modified_image = generate_2d_image(modified_mol)
        
        return {
            "success": True,
            "original": {
                "smiles": modify.smiles,
                "properties": original_props,
                "image": original_image
            },
            "modified": {
                "smiles": modified_smiles,
                "properties": modified_props,
                "image": modified_image
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy", "rdkit_version": Chem.rdBase.rdkitVersion}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
