import React, { useContext, useState } from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item';

// Configuration object for different categories
const categorySettings = {
  tiles: {
    sizeOptions: ["6.5x20", "7.5x30", "10x20", "10x30", "15x15", "15x90", "19.8x22.8 hex", "20x20", "20x60", "20x120", "23x27 hex", "23x120", "25x50", "25x60", "25x75", "25x150", "30x30", "30x60", "30x90", "33.3x100", "40x120", "45x45", "45x90", "60x60", "75x75", "80x80", "90x90", "100x100", "120x60", "120x120"],
    finishOptions: ["Matt", "Glossy", "Lappato"],
    typeOptions: ["Floor & Wall", "Wall", "Outdoor", "Pattern"],
    thicknessOptions: ["8", "9", "10", "10.5"],
    materialOptions: ["Porcelain", "Red Ceramic", "White Ceramic"],
    brandOptions: ["Baldocer", "Cristacer", "KTL", "Red", "STN", "Style", "Tau"],
    rectifiedOptions: ["Rectified", "Non-Rectified"],
    colourOptions: ['White', 'Beige', 'Grey', 'Cream', 'Brown', 'Black', 'Blue', 'Green', 'Red', 'Yellow', 'Pink']
  },
  laminate: {
    sizeOptions: ["20x140", "20x130", "14x64", "10x60", "24x202", "16x140"],
    finishOptions: ["Matt", "Glossy"], // No semi-gloss
    typeOptions: ["Straight Plank", "Herringbone", "XXL Plank", "Thin Plank"],
    thicknessOptions: ["7", "8", "9", "10", "12"],
    materialOptions: ["AC3", "AC4", "AC5", "AC6"], // Changed to AC Rating
    brandOptions: ["Krono Original", "Kronopol", "Shamrock", "Egger", "Supreme", "Balterio", "Floor2go", "Alsa", "Classen"],
    rectifiedOptions: ["15", "20", "25", "30", "35"], // Changed to Warranty
    additionalOptions: { // Additional options for Water Protection
      "Water_Protection": ["Suitable", "Not Suitable"]
    },
    colourOptions: ['Oak', 'Walnut', 'Grey', 'Birch', 'White', 'Black', 'Blue', 'Green', 'Red', 'Yellow', 'Pink']
  }
};

const ShopCategory = (props) => {
  const { category } = props;
  const settings = categorySettings[category] || categorySettings.tiles;
  const { all_product } = useContext(ShopContext);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortCriteria, setSortCriteria] = useState({
    size: '',
    finish: '',
    type: '',
    thickness: '',
    material: '',
    brand: '',
    rectified: '',
    ac_rating: '',
    underfloor_heat: '',
    water_protection: '',
    warranty: '',
    additional: {},
    colour: []
  });
  console.log("Current category:", category);
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  const matchesSearchTerm = (item) => {
    const searchLower = searchTerm.toLowerCase();
    return item.name.toLowerCase().includes(searchLower) ||
           item.size.toLowerCase().includes(searchLower) ||
           item.finish.toLowerCase().includes(searchLower) ||
           item.sub_category?.toLowerCase().includes(searchLower);
  };

  const handleColorChange = (e) => {
    const { value } = e.target;
    setSortCriteria(prev => {
      const newColours = prev.colour.includes(value) ? prev.colour.filter(c => c !== value) : [...prev.colour, value];
      return { ...prev, colour: newColours };
    });
  };

  const handleSortChange = (e) => {
    const { name, value } = e.target;
    setSortCriteria(prev => ({ ...prev, [name]: value }));
  };

  const renderTilesControls = () => {
    return (
      <>
        {/* Size dropdown */}
        <label htmlFor="size">Size:</label>
        <select name="size" id="size" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.sizeOptions.map(size => (
            <option key={size} value={size}>{size}cm</option>
          ))}
        </select>
  
        {/* Finish dropdown */}
        <label htmlFor="finish">Finish:</label>
        <select name="finish" id="finish" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.finishOptions.map(finish => (
            <option key={finish} value={finish}>{finish}</option>
          ))}
        </select>
  
        {/* Type dropdown */}
        <label htmlFor="type">Type:</label>
        <select name="type" id="type" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.typeOptions.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
  
        {/* Thickness dropdown */}
        <label htmlFor="thickness">Thickness:</label>
        <select name="thickness" id="thickness" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.thicknessOptions.map(thickness => (
            <option key={thickness} value={thickness}>{thickness}mm</option>
          ))}
        </select>
  
        {/* Material dropdown */}
        <label htmlFor="material">Material:</label>
        <select name="material" id="material" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.materialOptions.map(material => (
            <option key={material} value={material}>{material}</option>
          ))}
        </select>
  
        {/* Brand dropdown */}
        <label htmlFor="brand">Brand:</label>
        <select name="brand" id="brand" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.brandOptions.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
  
        {/* Rectified dropdown */}
        <label htmlFor="rectified">Rectified:</label>
        <select name="rectified" id="rectified" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {categorySettings.tiles.rectifiedOptions.map(rectified => (
            <option key={rectified} value={rectified}>{rectified}</option>
          ))}
        </select>
  
        {/* Colour checkboxes */}
        <label htmlFor="colour">Colours:</label>
        <div className="checkbox-container">
          {categorySettings.tiles.colourOptions.map(color => (
            <label key={color}>
              <input
                type="checkbox"
                name="colour"
                value={color}
                checked={sortCriteria.colour.includes(color)}
                onChange={handleColorChange}
                className='input-right'
              />
              {color}
            </label>
          ))}
        </div>
      </>
    );
  };

  const renderLaminateControls = () => {
    const laminate = categorySettings.laminate; // Using a local reference for clarity and brevity
  
    if (!laminate) {
      console.error('Laminate settings not available.');
      return null; // Or render some fallback UI
    }
  
    // Checking each property before rendering the control elements
    return (
      <>
        {/* Size dropdown */}
        <label htmlFor="size">Size:</label>
        <select name="size" id="size" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.sizeOptions?.map(size => (
            <option key={size} value={size}>{size}cm</option>
          ))}
        </select>
  
        {/* Finish dropdown */}
        <label htmlFor="finish">Finish:</label>
        <select name="finish" id="finish" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.finishOptions?.map(finish => (
            <option key={finish} value={finish}>{finish}</option>
          ))}
        </select>
  
        {/* Type dropdown */}
        <label htmlFor="type">Type:</label>
        <select name="type" id="type" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.typeOptions?.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
  
        {/* Thickness dropdown */}
        <label htmlFor="thickness">Thickness:</label>
        <select name="thickness" id="thickness" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.thicknessOptions?.map(thickness => (
            <option key={thickness} value={thickness}>{thickness}mm</option>
          ))}
        </select>
  
        {/* Material dropdown */}
        <label htmlFor="ac_rating">AC Rating:</label>
        <select name="ac_rating" id="ac_rating" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.materialOptions?.map(material => (
            <option key={material} value={material}>{material}</option>
          ))}
        </select>
  
        {/* Brand dropdown */}
        <label htmlFor="brand">Brand:</label>
        <select name="brand" id="brand" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.brandOptions?.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
  
        {/* Rectified dropdown (Warranty) */}
        <label htmlFor="warranty">Warranty:</label>
        <select name="warranty" id="warranty" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.rectifiedOptions?.map(warranty => (
            <option key={warranty} value={warranty}>{warranty} Years</option>
          ))}
        </select>
  
        {/* Water Protection dropdown */}
        <label htmlFor="water_protection">Water Protection:</label>
        <select name="water_protection" id="water_protection" onChange={handleSortChange} className="shop-select">
          <option value="">All</option>
          {laminate.additionalOptions['Water Protection']?.map(waterProtection => (
            <option key={waterProtection} value={waterProtection}>{waterProtection}</option>
          ))}
        </select>
  
        {/* Colour checkboxes */}
        <label htmlFor="colour">Colours:</label>
        <div className="checkbox-container">
          {laminate.colourOptions?.map(color => (
            <label key={color}>
              <input
                type="checkbox"
                name="colour"
                value={color}
                checked={sortCriteria.colour.includes(color)}
                onChange={handleColorChange}
                className='input-right'
              />
              {color}
            </label>
          ))}
        </div>
      </>
    );
  };
  

  const filteredProducts = all_product.filter(item => {
    const matchesThickness = sortCriteria.thickness ? item.thickness && item.thickness.toString() === sortCriteria.thickness.toString() : true;
    const matchesType = sortCriteria.type ? (item.type || "Unknown").toLowerCase() === sortCriteria.type.toLowerCase() : true;
  
    return (category === item.category) &&
      (!sortCriteria.colour.length || sortCriteria.colour.some(color => item.colour && item.colour.includes(color))) &&
      (sortCriteria.size ? item.size === sortCriteria.size : true) &&
      (sortCriteria.finish ? item.finish === sortCriteria.finish : true) &&
      matchesType &&
      matchesThickness &&
      (sortCriteria.material ? item.material === sortCriteria.material : true) &&
      (sortCriteria.brand ? item.brand === sortCriteria.brand : true) &&
      (sortCriteria.rectified ? item.rectified === sortCriteria.rectified : true) &&
      (sortCriteria.ac_rating ? item.ac_rating === sortCriteria.ac_rating : true) &&
      (sortCriteria.warranty ? item.warranty === sortCriteria.warranty : true) &&
      (sortCriteria.water_protection ? item.water_protection === sortCriteria.water_protection : true) &&
      (sortCriteria.underfloor_heat ? item.underfloor_heat === sortCriteria.underfloor_heat : true) &&
      matchesSearchTerm(item);
  });

  return (
    <div className='shop-category'>
      <div className="sidebar">
        <div className="search-container">
          <input
            type="text"
            placeholder={`Search ${props.category || 'all categories'}...`}
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button onClick={handleClearSearch} className="clear-button">Clear</button>
        </div>
        <div className="sorting-controls">
          {category === 'Tiles' ? renderTilesControls() : renderLaminateControls()}
        </div>
      </div>
      <div className="product-area">
        <div className="product-count">
          <p><span>Showing {filteredProducts.length} out of {all_product.length} products</span></p>
        </div>
        <div className="shopcategory-products">
          {filteredProducts.map((item, i) => (
            <Item key={i} id={item.id} name={item.name} size={item.size} image={item.images[0]} new_price={item.new_price} old_price={item.old_price}/>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShopCategory;

