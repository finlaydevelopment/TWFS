import React, {useContext,useState} from 'react'
import { useNavigate } from 'react-router-dom';
import './Measurement.css'
import { ShopContext } from '../../Context/ShopContext';

function MeasurementForm({ products }) {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const [width, setWidth] = useState('');
  const [length, setLength] = useState('');
  const [totalSquareMeters, setTotalSquareMeters] = useState('');
  const [useTotalSquareMeters, setUseTotalSquareMeters] = useState(true);
  const [unit, setUnit] = useState('m2'); // m2 for square meters, ft2 for square feet
  const { addToCart } = useContext(ShopContext);
  const navigate = useNavigate();
  const selectedProduct = products.find(product => product.id === selectedProductId);

  

  // Conversion constants
  const squareMetersToSquareFeet = 10.7639;
  const squareFeetToSquareMeters = 1 / squareMetersToSquareFeet;

  const convertArea = (area, toUnit) => {
    return toUnit === 'ft2' ? area * squareMetersToSquareFeet : area * squareFeetToSquareMeters;
  };

  const calculateTotalBoxes = () => {
    let area = useTotalSquareMeters ? parseFloat(totalSquareMeters) : width * length;
    if (unit === 'ft2') {
      area = convertArea(area, 'm2'); // Convert to square meters for calculation
    }
    const boxesNeeded = Math.ceil(area / selectedProduct.box_size);
    return boxesNeeded || 1; // Ensure at least 1 box is considered by default
  };

  const boxesNeeded = calculateTotalBoxes(); // Store the result to use it for rendering

  const calculateTotalPrice = () => {
    return (boxesNeeded * selectedProduct.box_size * selectedProduct.new_price).toFixed(2);
  };

  const calculateTotalArea = () => {
    let totalArea = boxesNeeded * selectedProduct.box_size;
    if (unit === 'ft2') {
      totalArea = convertArea(totalArea, 'ft2'); // Convert back to square feet if needed
    }
    return totalArea.toFixed(2);
  };
  const handleAddToCart = () => {
    if (!localStorage.getItem('auth-token')) {
      navigate('/login');
      return;
    }
    // Ensure these calculations are correctly fetching and calculating values
    const totalBoxes = calculateTotalBoxes(); // Assuming this function is correctly implemented
    const totalPrice = calculateTotalPrice(); // Assuming this function is correctly implemented
    const totalArea = calculateTotalArea(); // Assuming this function is correctly implemented
  
    // Debugging: Log values to ensure they are as expected
    console.log(
      `Adding to cart: Product ID: ${selectedProductId}, Total Boxes: ${totalBoxes}, Total Area: ${totalArea}, Total Price: ${totalPrice}`
    );
  
    // Correctly call addToCart with all necessary arguments
    addToCart(selectedProductId, totalBoxes, totalArea, totalPrice);
  };

  return (
    <div className='pad'>
      
      <select onChange={(e) => setSelectedProductId(Number(e.target.value))}>
        {products.map(product => (
          <option key={product.id} value={product.id}>{product.name}</option>
        ))}
      </select>

      <div className='flex'>
        <h3>Price your area</h3>
        <div className="style">
          <label className={unit === 'm2' ? 'selected-unit' : 'unselected-unit'}>
            <input
              type="radio"
              name="unitType"
              checked={unit === 'm2'}
              onChange={() => setUnit('m2')}
            />
            m²
          </label>
          <label className={unit === 'ft2' ? 'selected-unit' : 'unselected-unit'}>
            <input
              type="radio"
              name="unitType"
              checked={unit === 'ft2'}
              onChange={() => setUnit('ft2')}
            />
            ft²
          </label>
        </div>
      </div>

      <div className="style2">
        <label className={useTotalSquareMeters ? 'selected-unit' : 'unselected-unit'} id='total-area'>
          <input
            type="radio"
            name="inputType"
            checked={useTotalSquareMeters}
            onChange={() => setUseTotalSquareMeters(true)}
          />
          Total Area
        </label>
        <label className={!useTotalSquareMeters ? 'selected-unit' : 'unselected-unit'}>
          <input
            type="radio"
            name="inputType"
            checked={!useTotalSquareMeters}
            onChange={() => setUseTotalSquareMeters(false)}
          />
          W x L
        </label>
      </div>
      <div className="userInput-style">
        {useTotalSquareMeters ? (
          <input
            type="number"
            value={totalSquareMeters}
            placeholder={`Total Area (${unit})`}
            onChange={(e) => setTotalSquareMeters(e.target.value)}
          />
        ) : (
          <>
            <input
              type="number"
              value={width}
              placeholder={`Width (${unit})`}
              onChange={(e) => setWidth(e.target.value)}
            />
            <p>x</p>
            <input
              type="number"
              value={length}
              placeholder={`Length (${unit})`}
              onChange={(e) => setLength(e.target.value)}
            />
          </>
        )}
      </div>
      <div className="flex">
        <div className="coverageDisplay">
          <p className='infoDisplay'>{boxesNeeded} {boxesNeeded === 1 ? 'Box' : 'Boxes'}</p>
          <p className='font12'>will cover: {calculateTotalArea()} {unit}</p>
        </div>
        <div className="priceDisplay">
          <p className='infoDisplay'>£{calculateTotalPrice()}</p>
          <p className='font12'>inc VAT</p>
        </div>
      </div>
      <div className="cart-button">
      <button onClick={handleAddToCart}>ADD TO CART</button>
      </div>
      
    </div>
  );
}

export default MeasurementForm;