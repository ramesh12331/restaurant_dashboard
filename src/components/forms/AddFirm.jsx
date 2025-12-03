import React, { useState } from 'react'
import { API_URI } from '../../data/ApiPath';
import { toast } from 'react-toastify';

const AddFirm = () => {
  const [firmName, setFirmName] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState([]);
  const [region, setRegion] = useState([]);
  const [offer, setOffer] = useState("");
  const [file, setFile] = useState(null);

  const handleCategoreyChange = (event) =>{
    const value = event.target.value;
    if(category.includes(value)){
      setCategory(category.filter((item)=> item !== value));
    }else{
      setCategory([...category, value])
    }
  }

  const handleRegionChange=(event) =>{
    const value = event.target.value
    if(region.includes(value)){
      setRegion(region.filter((item)=>item !== value))
    }else{
      setRegion([...region, value])
    }
  }

  const handleImageUpload = (event) =>{
    const selectedImage = event.target.files[0];
    setFile(selectedImage)
  }

  const handleFirmSubmit = async (e) =>{
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem('loginToken')
      if(!loginToken){
        console.log("User Not Authenticated");
      }
      
      const formData = new FormData();
        formData.append('firmName', firmName);
        formData.append('area', area);
        formData.append('offer', offer);
        formData.append('image', file);
        
        category.forEach((value) =>{
          formData.append('category',value)
        })

        region.forEach((value)=>{
          formData.append('region', value)
        })

        const response = await fetch(`${API_URI}/firm/add-firm`,{method:"POST", headers : {'token' : `${loginToken}`}, body:formData});
        const data =await response.json();
        if(response.ok){
          console.log(data);
          // alert("Firm added successfully");
          toast.success("Firm added successfully");
          setFirmName("");
          setArea("");
          setCategory([]);
          setRegion([]);
          setOffer("");
          setFile(null)
        }else if(data.message === "vendor can have only one firm"){
          // alert("Firm Exist. only one firm can be added")
          toast.success("Firm Exist. only one firm can be added");
        }else{
          // alert("Failed to add firm")
          toast.success("Failed to add firm");
        }
        const mango = data.firmId;
        localStorage.setItem('firmId', mango)
    } catch (error) {
      console.error("Failed to add firm")
    }
  }
 
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-200 w-96 shadow-lg/20 py-5">
        <form onSubmit={handleFirmSubmit} className="card-body">
          <h2 className="text-2xl font-bold text-center text-amber-900">Add Firm</h2>
          <label className="fieldset">
            <span className="">Firm Name</span>
            <input
              type="text"
              name = "firmName"
              value={firmName}
              onChange={(e)=>setFirmName(e.target.value)}
              className="input input-neutral"
              placeholder="Firm Name"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Area</span>
            <input
              type="text"
              name="area"
              value={area}
              onChange={(e)=>setArea(e.target.value)}
              className="input input-neutral"
              placeholder="Location"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Category</span>
              <div className='flex space-x-4'>
                <div>
                  <span className='font-bold'>Veg :</span> <input type="checkbox" checked={category.includes("veg")} onChange={handleCategoreyChange} value="veg" className="checkbox checkbox-accent checkbox-xs" />
                </div>
                <div>
                  <span className='font-bold'>Non-Veg :</span> <input type="checkbox" checked={category.includes("non-veg")} onChange={handleCategoreyChange} value="non-veg" className="checkbox checkbox-accent checkbox-xs" />
                </div>
              </div>
          </label>
            <label className="fieldset">
            <span className="">Offer</span>
            <input
              type="text"
              name="offer"
              value={offer}
              onChange={(e)=>setOffer(e.target.value)}
              className="input input-neutral"
              placeholder="50 % off"
              required
            />
          </label>
           <label className="fieldset">
            <span className="">Region</span>
              <div className='flex space-x-1'>
                <div>
                  <span className='font-semibold text-xs'>South Indian :</span> <input type="checkbox" checked={region.includes("south-indian")} value="south-indian" onChange={handleRegionChange} className="checkbox checkbox-accent checkbox-xs" />
                </div>
                <div>
                  <span className='font-semibold text-xs'>North Indian :</span> <input type="checkbox" checked={region.includes("north-indian")} value="north-indian" onChange={handleRegionChange} className="checkbox checkbox-accent checkbox-xs" />
                </div>
                <div>
                  <span className='font-semibold text-xs'>Chinese :</span> <input type="checkbox" checked={region.includes("chinese")} value="chinese" onChange={handleRegionChange} className="checkbox checkbox-accent checkbox-xs" />
                </div>
                <div>
                  <span className='font-semibold text-xs'>Bakery :</span> <input type="checkbox" checked={region.includes("bakery")} value="bakery" onChange={handleRegionChange} className="checkbox checkbox-accent checkbox-xs" />
                </div>
              </div>
          </label>
           <label className="fieldset">
            <span className="">Firm Image</span>
            <input
               type="file"
              className="file-input"
              // ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              required
            />
          </label>
          <div className="card-actions justify-center">
            <button type='submit' className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddFirm


