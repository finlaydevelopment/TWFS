import React, { useState } from 'react';
import './AddProduct.css';
import upload from '../../assets/upload-solid.svg';
console.log("render try")
const AddProduct = () => {
    console.log("AddProduct component is rendering");
    const [image, setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        size: "6.5x20",
        square_id: "",
        desc: "",
        category: "Tiles",
        sub_category: "Floor & Wall",
        image: "",
        new_price: "",
        old_price: "",
        box_size: "",
        finish: "Matt",
        r_rating: "",
        brand: "Baldocer",
        rectified: "Rectified",
        thickness: "8",
        material: "Porcelain",
        pallet: "",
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
        <h2>Add Tiles</h2>
        
        <div className="addproduct-itemfield">
            <div className="itemfield-left">
                <p>Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Product Name"/>
                <p>Format</p>
                <select value={productDetails.size} onChange={changeHandler} name="size" className="add-product-selector">
                    <option value="6.5x20">6.5x20cm</option>
                    <option value="7.5x30">7.5x30cm</option>
                    <option value="10x20">10x20cm</option>
                    <option value="10x30">10x30cm</option>
                    <option value="15x15">15x15cm</option>
                    <option value="15x90">15x90cm</option>
                    <option value="19.8x22.8">19.8x22.8cm HEX</option>
                    <option value="20x20">20x20cm</option>
                    <option value="20x60">20x60cm</option>
                    <option value="20x120">20x120cm</option>
                    <option value="23x27">23x27cm HEX</option>
                    <option value="23x120">23x120cm</option>
                    <option value="25x50">25x50cm</option>
                    <option value="25x60">25x60cm</option>
                    <option value="25x75">25x75cm</option>
                    <option value="25x150">25x150cm</option>
                    <option value="30x30">30x30cm</option>
                    <option value="30x60">30x60cm</option>
                    <option value="30x90">30x90cm</option>
                    <option value="33.3x100">33.3x100cm</option>
                    <option value="40x120">40x120cm</option>
                    <option value="45x45">45x45cm</option>
                    <option value="45x90">45x90cm</option>
                    <option value="60x60">60x60cm</option>
                    <option value="75x75">75x75cm</option>
                    <option value="80x80">80x80cm</option>
                    <option value="90x90">90x90cm</option>
                    <option value="100x100">100x100cm</option>
                    <option value="120x60">120x60cm</option>
                    <option value="120x120">120x120cm</option>
                </select>
                <p>Square ID</p>
                <input value={productDetails.square_id} onChange={changeHandler} type="text" name="square_id" placeholder="Square ID e.g TW001"/>
    
                <p>Description</p>
                <textarea value={productDetails.desc} onChange={changeHandler} type="text" name="desc" placeholder="Product Description" maxLength="320"/>
                <p>Rectified</p>
                <select value={productDetails.rectified} onChange={changeHandler} name="rectified" className="add-product-selector">
                    <option value="Rectified">Rectified</option>
                    <option value="Non-Rectified">Non-Rectified</option>
                </select>
                <p>Brand</p>
                <select value={productDetails.brand} onChange={changeHandler} name="brand" className="add-product-selector">
                    <option value="Baldocer">Baldocer Ceramica</option>
                    <option value="Cristacer">Cristacer Ceramica</option>
                    <option value="KTL">KTL Ceramica</option>
                    <option value="Red">Red Ceramica (redline)</option>
                    <option value="STN">STN Ceramica</option>
                    <option value="Style">Style Ceramica (Allstyle)</option>
                    <option value="Tau">Tau Ceramica</option>
                </select>
                <p>Pallet Size m2</p>
                <input value={productDetails.pallet} onChange={changeHandler} type="number" name="pallet" placeholder="Pallet Size (M2) e.g 43.2"/>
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
                    <option value="Tiles">Tiles</option>
                </select>
                <p>Sub Category</p>
                <select value={productDetails.sub_category} onChange={changeHandler} name="sub_category" className="add-product-selector">
                    <option value="Floor & Wall">Floor & Wall Tiles</option>
                    <option value="Wall">Wall Tiles</option>
                    <option value="Outdoor">20mm Tiles Outdoor</option>
                    <option value="Patern">Patern Tiles</option>
                </select>
                <p>Box Size m2</p>
                <input value={productDetails.box_size} onChange={changeHandler} type="number" name="box_size" placeholder="Box Size (M2) e.g 1.44"/>
                <p>Finish</p>
                <select value={productDetails.finish} onChange={changeHandler} name="finish" className="add-product-selector">
                    <option value="Matt">Matt</option>
                    <option value="Glossy">Glossy</option>
                    <option value="Lappato">Semi-Glossy/lappato</option>
                </select>
                <p>Thickness</p>
                <select value={productDetails.thickness} onChange={changeHandler} name="thickness" className="add-product-selector">
                    <option value="8">8mm</option>
                    <option value="9">9mm</option>
                    <option value="10">10mm</option>
                    <option value="10.5">10.5mm</option>
                </select>
                <p>Material</p>
                <select value={productDetails.material} onChange={changeHandler} name="material" className="add-product-selector">
                    <option value="Porcelain">Porcelain</option>
                    <option value="Red Ceramic">Red Ceramic</option>
                    <option value="White Ceramic">White Ceramic</option>
                </select>
                <p>Anti Slip Rating</p>
                <input value={productDetails.r_rating} onChange={changeHandler} type="text" name="r_rating" placeholder="R Rating e.g R10"/>
                <p>Colour</p>
                <div className="checkbox-container">
                    {['White', 'Beige', 'Grey', 'Cream', 'Brown', 'Black', 'Blue', 'Green', 'Red', 'Yellow', 'Pink'].map(color => (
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