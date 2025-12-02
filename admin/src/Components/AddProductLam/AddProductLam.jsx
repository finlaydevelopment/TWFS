import React, { useState } from 'react';
import './AddProductLam.css';
import upload from '../../assets/upload-solid.svg';

const AddProduct = () => {
    const [image, setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        size: "20x140",
        square_id: "",
        desc: "",
        category: "Laminate",
        sub_category: "Straight Plank",
        image: "",
        new_price: "",
        old_price: "",
        box_size: "",
        finish: "Matt",
        ac_rating: "AC3",
        brand: "Kronopol",
        thickness: "8",
        warranty:"15",
        underfloor_heat:"Suitable",
        water_protection:"24",
        pallet:"",
        colour: [],
    });

    const imageHandler = (e) => {
        setImage(e.target.files[0]);
    };

    

    const changeHandler = (e) => {
        const { name, value, type, checked } = e.target;
        console.log("Name:", name);
        console.log("Value:", value);
        console.log("Checked:", checked);
        
        if (type === "checkbox") {
            let updatedColours;
            if (checked) {
                updatedColours = [...productDetails.colour, value];
            } else {
                updatedColours = productDetails.colour.filter(color => color !== value);
            }
            console.log("Updated Colours:", updatedColours);
            setProductDetails({ ...productDetails, colour: updatedColours });
        } else {
            setProductDetails({ ...productDetails, [name]: value });
        }
    };
    const Add_Product = async () => {
        console.log(productDetails); // Check if productDetails contains the correct data
        let responseData;
        let product = productDetails;
        let formData = new FormData();
        formData.append('product', image);
    
        await fetch('http://localhost:4000/upload', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
            },
            body: formData,
        }).then(resp => resp.json()).then(data => {
            responseData = data;
        });
    
        if (responseData && responseData.success) {
            product.image = responseData.image_url;
            await fetch('http://localhost:4000/addproduct', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(product), // Make sure product is being sent correctly
            }).then(resp => resp.json()).then(data => {
                data.success ? alert("Product Added") : alert("Failed to add product");
            });
        }
    };
  return (
    <div className='add-product'>
        <h2>Add Laminate</h2>
        
        <div className="addproduct-itemfield">
            <div className="itemfield-left">
                <p>Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Product Name"/>
                <p>Format</p>
                <select value={productDetails.size} onChange={changeHandler} name="size" className="add-product-selector">
                    <option value="20x130">20x130cm (krono Original & Shamrock)</option>
                    <option value="20x140">20x140cm (Kronopol)</option>
                    <option value="14x64">14x64cm (big Herringbone)</option>
                    <option value="10x60">10x60cm (small Herringbone)</option>
                    <option value="24x202">24x202cm (XXL Plank)</option>
                    <option value="16x140">16x140cm (Thin Plank)</option>
                </select>
                <p>Square ID</p>
                <input value={productDetails.square_id} onChange={changeHandler} type="text" name="square_id" placeholder="Square ID e.g TW001"/>
    
                <p>Description</p>
                <textarea value={productDetails.desc} onChange={changeHandler} type="text" name="desc" placeholder="Product Description" maxLength="320"/>
                <p>AC Rating</p>
                <select value={productDetails.ac_rating} onChange={changeHandler} name="ac_rating" className="add-product-selector">
                    <option value="AC3">AC3</option>
                    <option value="AC4">AC4</option>
                    <option value="AC5">AC5</option>
                    <option value="AC6">AC6</option>
                </select>
                <p>Brand</p>
                <select value={productDetails.brand} onChange={changeHandler} name="brand" className="add-product-selector">
                    <option value="Kronopol">Kronopol</option>
                    <option value="Krono Original">Krono Original</option>
                    <option value="Floor2Go">Floor2Go</option>
                    <option value="Shamrock">Shamrock</option>
                    <option value="Alsa">Alsa</option>
                    <option value="Classen">Classen</option>
                    <option value="Egger">Egger</option>
                    <option value="Supreme">Supreme</option>
                    <option value="Balterio">Balterio</option>
                </select>
                <p>Water Resistant</p>
                <select value={productDetails.water_protection} onChange={changeHandler} name="water_protection" className="add-product-selector">
                    <option value="24">Water Resistant(24hr)</option>
                    <option value="48">Water Resistant(48hr)</option>
                    <option value="72">Water Resistant(72hr)</option>
                    <option value="Not Suitable">Not Water Resistant</option>
                </select>
                <label htmlFor="file-input">
                    <p>Upload Images</p>
                    <img src={image?URL.createObjectURL(image):upload} alt="" className='addproduct-thumbnail'/>
                </label>
                <input onChange={imageHandler} type="file" name="image" id='file-input' hidden/>
            </div>
            <div className="itemfield-right">
                <p>Old Price</p>
                <input value={productDetails.old_price} onChange={changeHandler} type="number" name="old_price" placeholder="RRP Price"/>
                <p>Sale Price</p>
                <input value={productDetails.new_price} onChange={changeHandler} type="number" name="new_price" placeholder="Sale Price"/>
                <p>Category</p>
                <select value={productDetails.category} onChange={changeHandler} name="category" className="add-product-selector">

                    <option value="Laminate">Laminate</option>
                
                </select>
                <p>Sub Category</p>
                <select value={productDetails.sub_category} onChange={changeHandler} name="sub_category" className="add-product-selector">
                    <option value="Straight Plank">Straight Plank</option>
                    <option value="Herringbone">Herringbone</option>
                    <option value="XXL Plank">XL Plank</option>
                    <option value="Thin Plank">Thin Plank</option>
                </select>
                <p>Box Size m2</p>
                <input value={productDetails.box_size} onChange={changeHandler} type="number" name="box_size" placeholder="Box Size (M2) e.g 1.44"/>
                <p>Pallet Size m2</p>
                <input value={productDetails.pallet} onChange={changeHandler} type="number" name="pallet" placeholder="Pallet Size (M2) e.g 43.2"/>
                <p>Finish</p>
                <select value={productDetails.finish} onChange={changeHandler} name="finish" className="add-product-selector">
                    <option value="Matt">Matt</option>
                    <option value="Glossy">Glossy</option>
                </select>
                <p>Thickness</p>
                <select value={productDetails.thickness} onChange={changeHandler} name="thickness" className="add-product-selector">
                    <option value="8">7mm</option>
                    <option value="8">8mm</option>
                    <option value="9">9mm</option>
                    <option value="10">10mm</option>
                    <option value="12">12mm</option>
                </select>
                <p>Warranty</p>
                <select value={productDetails.warranty} onChange={changeHandler} name="warranty" className="add-product-selector">
                    <option value="15">15 Years</option>
                    <option value="20">20 Years</option>
                    <option value="25">25 Years</option>
                    <option value="30">30 Years</option>
                    <option value="35">35 Years</option>
                </select>
                <p>Underfloor Heating</p>
                <select value={productDetails.underfloor_heat} onChange={changeHandler} name="underfloor_heat" className="add-product-selector">
                    <option value="Suitable">Suitable</option>
                    <option value="Not Suitable">Not Suitable</option>
            
                </select>
                <p>Colour</p>
                <div className="checkbox-container">
                    {['Oak', 'Walnut', 'Grey', 'Birch', 'White', 'Black', 'Blue', 'Green', 'Red', 'Yellow', 'Pink'].map(color => (
                        <label key={color}>
                            <input
                                type="checkbox"
                                name="colour"
                                value={color}
                                className='input-right'
                                checked={productDetails.colour.includes(color)}
                                onChange={changeHandler}
                            />
                            {color}
                        </label>
                    ))}
                </div>
            </div>
        </div>
        <button onClick={()=>{Add_Product()}} className='addproduct-button'>Add Product</button>
    </div>
  )
}

export default AddProduct