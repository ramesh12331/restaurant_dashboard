import React, { useState } from 'react'
import { API_URI } from '../../data/ApiPath';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState([]);
    const [bestSeller, setBestSeller] = useState(false);
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState("");

    const navigate = useNavigate();

     const handleCategoryChange = (event)=>{
      const value = event.target.value;
        if(category.includes(value)){
          setCategory(category.filter((item)=> item !== value));
        }else{
          setCategory([...category, value])
        }
  }

  const handleBestSeller =(event)=>{
    const value = event.target.value === 'true'
      setBestSeller(value)
  }
  const handleImageUpload =(event)=>{
    const selectedImage = event.target.files[0];
    setImage(selectedImage)
}

  const handleAddProduct = async(e)=>{
      e.preventDefault()
    // setLoading(true); 

      try {
        const loginToken = localStorage.getItem('loginToken');
          const firmId = localStorage.getItem('firmId')

          if(!loginToken || !firmId){
              console.error("user not authenticated")
          }
          
        const formData = new FormData();
        formData.append('productName', productName);
        formData.append('price', price);
        formData.append('description', description);
        formData.append('bestSeller', bestSeller)
        formData.append('image', image)

        category.forEach((value)=>{
          formData.append('category', value)
        });
   
          const response = await fetch(`${API_URI}/product/add-product/${firmId}`, {
            method:'POST',
            body: formData
          })
            const data = await response.json()

            if(response.ok){
              // alert('Product added succesfully')
              toast.success("Product added succesfully");
              navigate("/all-products")
            }
            setProductName("")
            setPrice("");
            setCategory([])
            setBestSeller(false);
            setImage(null);
            setDescription("")

      } catch (error) {
          // alert('Failed to add Product')
          toast.success("Failed to add Product");
      }
      // finally {
      //   setLoading(false); 
      // }
  }


  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-200 w-96 shadow-lg/20 py-5">
        <form onSubmit={handleAddProduct} className="card-body">
          <h2 className="text-2xl font-bold text-center text-amber-900">Add Product</h2>
          <label className="fieldset">
            <span className="">Product Name</span>
            <input
              type="text"
              name="productName"
              value={productName}
              onChange={(e)=>setProductName(e.target.value)}
              className="input input-neutral"
              placeholder="Product Name"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Price</span>
            <input
              type="text"
              name='price'
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
              className="input input-neutral"
              placeholder="Price"
              required
            />
          </label>
          <label className="fieldset">
            <span className="">Category</span>
              <div className='flex space-x-4'>
                <div>
                  <span className='font-bold'>Veg :</span> <input type="checkbox" checked={category.includes("veg")} onChange={handleCategoryChange} value="veg" className="checkbox checkbox-accent checkbox-xs" />
                </div>
                <div>
                  <span className='font-bold'>Non-Veg :</span> <input type="checkbox" checked={category.includes("non-veg")} onChange={handleCategoryChange} value="non-veg" className="checkbox checkbox-accent checkbox-xs" />
                </div>
              </div>
          </label>
         
           <label className="fieldset">
            <span className="">Best Seller</span>
              <div className='flex space-x-4'>
                <div className='flex items-center space-x-0.5'>
                  <span className='font-semibold'>Yes :</span> <input type="radio" value="true" checked = {bestSeller === true} onChange={handleBestSeller} className="" />
                </div>
                <div className='flex items-center space-x-0.5'>
                  <span className='font-semibold'>No :</span> <input type="radio" value="false" checked = {bestSeller === false} onChange={handleBestSeller} className="" />
                </div>
              </div>
          </label>
         
          <label className="fieldset">
            <span className="">Desription</span>
            <input
              type="text"
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
              className="input input-neutral"
              placeholder="Desription"
              required
            />
          </label>
           <label className="fieldset">
            <span className="">Firm Image</span>
            <input
              type="file"
              className="file-input"
              onChange={handleImageUpload}
              accept="image/*"
              required
            />
          </label>
          <div className="card-actions justify-center">
            <button className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProduct
