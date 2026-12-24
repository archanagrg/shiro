import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const {productId} = useParams();
  const {products , currency, addToCart}= useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')
  
  const fetchProductData = async () => {
    products.map((item)=>{
      if(item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        
        return null;
      }
    })
  }
  
  useEffect(() => {
    fetchProductData()
  }, [productId, products])

  return productData ? (
    <div className='pt-10 pb-16 transition-opacity duration-500 ease-in opacity-100'>
      {/* Product Data */}
      <div className='flex flex-col gap-10 lg:gap-14 sm:flex-row'>
        {/* Product Images */}
        <div className='flex flex-col-reverse flex-1 gap-3 sm:flex-row'>
          <div className='flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto justify-start sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <button
                type='button'
                key={index}
                onClick={() => setImage(item)}
                className={`w-[22%] sm:w-full shrink-0 overflow-hidden rounded-xl border p-1 bg-white transition-colors ${
                  item === image ? 'border-[#ff1a1a]' : 'border-white/15 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={item} className='w-full aspect-square object-cover rounded-lg' alt='' />
              </button>
            ))}
          </div>
          <div className='w-full sm:w-[80%] overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-2'>
            <div className='overflow-hidden rounded-xl bg-white'>
              <img className='w-full h-auto object-cover' src={image} alt={productData.name} />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff1a1a]'>
            SHIRO Originals
          </p>
          <h1 className='font-display mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.02em] text-white'>
            {productData.name}
          </h1>
          <div className='flex items-center gap-1 mt-3'>
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_dull_icon} alt='' className='w-3.5 opacity-60' />
            <p className='pl-2 text-xs text-[#8fa6b2]'>(122 Reviews)</p>
          </div>
          <p className='mt-5 text-3xl font-bold text-white tracking-[0.02em]'>
            {currency} {productData.price}
          </p>
          <p className='mt-4 text-sm text-[#8fa6b2] leading-relaxed md:w-4/5'>
            {productData.description}
          </p>

          <div className='flex flex-col gap-3 my-8'>
            <p className='text-xs font-semibold uppercase tracking-[0.16em] text-white/80'>
              Select Size
            </p>
            <div className='flex flex-wrap gap-2.5'>
              {productData.sizes.map((item, index) => (
                <button
                  type='button'
                  onClick={() => setSize(item)}
                  className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
                    item === size
                      ? 'border-[#ff1a1a] bg-[#ff1a1a] text-white'
                      : 'border-white/20 bg-white/[0.04] text-white/80 hover:border-white hover:text-white'
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            type='button'
            onClick={() => addToCart(productData._id, size)}
            className='shiro-primary-btn px-10 py-3.5 text-xs'
          >
            Add To Cart
          </button>

          <hr className='mt-8 border-white/10 sm:w-4/5' />
          <div className='flex flex-col gap-1.5 mt-5 text-xs sm:text-sm text-[#8fa6b2]'>
            <p>&bull; 100% Original SHIRO Product.</p>
            <p>&bull; Cash on delivery is available on this item.</p>
            <p>&bull; Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* Description and Review Section */}
      <div className='mt-20'>
        <div className='flex gap-2'>
          <b className='rounded-t-xl border border-b-0 border-white/15 bg-white/[0.05] px-6 py-3 text-xs uppercase tracking-[0.12em] text-white'>
            Description
          </b>
          <p className='rounded-t-xl border border-b-0 border-white/10 bg-transparent px-6 py-3 text-xs uppercase tracking-[0.12em] text-[#8fa6b2]'>
            Reviews (122)
          </p>
        </div>
        <div className='flex flex-col gap-4 rounded-b-2xl rounded-tr-2xl border border-white/15 bg-white/[0.03] px-6 py-7 text-sm text-[#8fa6b2] leading-relaxed'>
          <p>
            Engineered with heavyweight fabrics and crisp streetwear proportions, every SHIRO Originals piece balances everyday comfort with bold visual identity.
          </p>
          <p>
            Built to layer seamlessly across seasons, finished with reinforced stitching and clean detailing for long-term wear.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : (
    <div className='min-h-[60vh] opacity-0'></div>
  )
}

export default Product