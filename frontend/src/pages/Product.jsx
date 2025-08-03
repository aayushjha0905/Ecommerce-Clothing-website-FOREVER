import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { useEffect } from 'react';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';


const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [ productData, setProductData ] = useState(false);
  const [ image, setImage ] = useState('');
  const [ size, setSize ] = useState('');

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        // console.log(item);
        return null;
      }
    })
  }

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product Data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        
        {/* Product Images */}
        <div className='flex-1 flex 
        flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
            productData.image.map((item, index) => (
              <img onClick={() => setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer ' />
              ))
              }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto' alt="" />
          </div>
        </div>

        {/* Product Infoo */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-2 mt-2'>
            <img src={assets.star_icon} className='w-3' alt="" />
            <img src={assets.star_icon} className='w-3' alt="" />
            <img src={assets.star_icon} className='w-3' alt="" />
            <img src={assets.star_icon} className='w-3' alt="" />
            <img src={assets.star_dull_icon} className='w-3' alt="" />
            <p className='pl-2'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size:</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button key={index} className={`border-2 border-gray-300 px-3 py-1 rounded-md ${item === size ? 'bg-gray-400 ' : ''}`} onClick={() => setSize(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => addToCart(productData._id, size)} className='bg-black text-white px-8 py-3 rounded-md text-sm active:bg-gray-700'>Add to Cart</button>
          <hr className='my-8 sm:w-4/5' />
          <div className='flex flex-col text-sm text-gray-500 mt-5 gap-1'>
            <p>100% Original Product.</p>
            <p>cash on delivery is available on this product.</p>
            <p>Easy returns and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>
      {/* Description & Review Section */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm'>
          <p> An e-commerce website is an online platform that facilitates the buying and selling of goods and services over the internet. It serves as a virtual marketplace where business and individual can showcase their products, interact with the coustomers, and conduct transactions without the need for a physical presence. E-commerce websites have gained Immense popularity dur to theri convenience, accessibilty, and the global reach they offer.</p>
          <p> E-commerce website typically display products or services along with detailed description, images, prices and any availabe variations(e,g,.sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>

        {/* Display related products */}
        <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
      </div>
    </div>
  ) : <div className=''>Loading...</div>
}

export default Product;