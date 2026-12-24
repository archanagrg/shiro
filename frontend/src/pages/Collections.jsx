import React, { useContext, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { getSectionById, productMatchesSection } from '../utils/collectionSections';


const Collections = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [activeSection, setActiveSection] = useState(null);
  const [sortType, setSortType] = useState('relavent');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const subCategoryParam = searchParams.get('subCategory');
    const sectionParam = searchParams.get('section');
    setCategory(categoryParam ? [categoryParam] : []);
    setSubCategory(subCategoryParam ? [subCategoryParam] : []);
    setActiveSection(sectionParam ? getSectionById(sectionParam) : null);
  }, [searchParams]);

  const clearSection = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('section');
    setSearchParams(nextParams);
  };


  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));

    }
    else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));

    }
    else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  }

  const applyFilter = () => {

    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    if (activeSection) {
      productsCopy = productsCopy.filter(item => productMatchesSection(item, activeSection));
    }

    setFilterProducts(productsCopy);
  }

  const sortProducts = () => {
    let fpCopy = filterProducts.slice();
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
  }


  useEffect(() => {
    applyFilter();
  }, [category, subCategory, activeSection, search, showSearch, products])

  useEffect(() => {
    sortProducts();
  }, [sortType])


  return (
    <div className='flex flex-col gap-6 pt-10 pb-16 sm:flex-row sm:gap-10'>
      {/* Filter Options */}
      <aside className='min-w-60 sm:w-64 shrink-0'>
        <p
          onClick={() => setShowFilter(!showFilter)}
          className='font-display flex items-center gap-2 my-2 text-sm font-bold uppercase tracking-[0.18em] text-white cursor-pointer sm:cursor-default'
        >
          Filters
          <img
            className={`h-3 brightness-0 invert sm:hidden transition-transform ${showFilter ? 'rotate-90' : ''}`}
            src={assets.dropdown_icon}
            alt=''
          />
        </p>

        {/* Category Filter */}
        <div className={`rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 mt-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8fa6b2]'>
            Categories
          </p>
          <div className='flex flex-col gap-2.5 text-sm text-white/80'>
            {['Streetwear', 'Casual', 'Trending'].map((cat) => (
              <label key={cat} className='flex items-center gap-2.5 cursor-pointer hover:text-white transition-colors'>
                <input
                  className='w-3.5 h-3.5 accent-[#ff1a1a] cursor-pointer'
                  type='checkbox'
                  value={cat}
                  checked={category.includes(cat)}
                  onChange={toggleCategory}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 my-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8fa6b2]'>
            Type
          </p>
          <div className='flex flex-col gap-2.5 text-sm text-white/80'>
            {['Topwear', 'Bottomwear', 'Outerwear'].map((sub) => (
              <label key={sub} className='flex items-center gap-2.5 cursor-pointer hover:text-white transition-colors'>
                <input
                  className='w-3.5 h-3.5 accent-[#ff1a1a] cursor-pointer'
                  type='checkbox'
                  value={sub}
                  checked={subCategory.includes(sub)}
                  onChange={toggleSubCategory}
                />
                {sub}
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Side */}
      <div className='flex-1'>
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 text-lg sm:text-2xl'>
          <div className='flex flex-wrap items-center gap-3'>
            <Title text1={'ALL'} text2={'COLLECTIONS'} />
            {activeSection && (
              <button
                type='button'
                onClick={clearSection}
                className='mb-3 inline-flex items-center gap-2 rounded-full border border-[#ff1a1a]/60 bg-[#ff1a1a]/10 px-3.5 py-1 text-xs font-medium text-white hover:bg-[#ff1a1a] transition-colors'
              >
                <span>{activeSection.title}</span>
                <span aria-hidden='true'>×</span>
              </button>
            )}
          </div>

          {/* Product Sort */}
          <select
            onChange={(e) => setSortType(e.target.value)}
            className='shiro-input rounded-full px-4 py-2 text-xs sm:text-sm cursor-pointer self-start sm:self-auto'
          >
            <option className='bg-[#04141d] text-white' value='relavent'>Sort by: Relevant</option>
            <option className='bg-[#04141d] text-white' value='low-high'>Sort by: Low to High</option>
            <option className='bg-[#04141d] text-white' value='high-low'>Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        {filterProducts.length > 0 ? (
          <div className='grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 gap-y-8'>
            {filterProducts.map((item, index) => (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
            ))}
          </div>
        ) : (
          <div className='rounded-2xl border border-white/10 bg-white/[0.03] py-20 text-center text-sm text-[#8fa6b2]'>
            No drops match your selected filters.
          </div>
        )}
      </div>
    </div>
  )
}

export default Collections