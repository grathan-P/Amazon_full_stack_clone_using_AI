import React from 'react';
import CategoryBox from './CategoryBox';
import { useLanguage } from '../context/LanguageContext.jsx';

// Import all box folder images for first 8 categories
import box2 from '../../images/box2.jpg';
import box3_1 from '../../images/box3/box3_1.jpg';
import box3_2 from '../../images/box3/box3_2.jpg';
import box3_3 from '../../images/box3/box3_3.jpg';
import box3_4 from '../../images/box3/box3_4.jpg';
import box4_1 from '../../images/box4/box4_1.jpg';
import box4_2 from '../../images/box4/box4_2.jpg';
import box4_3 from '../../images/box4/box4_3.jpg';
import box4_4 from '../../images/box4/box4_4.jpg';
import box5_1 from '../../images/box5/box5_1.jpg';
import box5_2 from '../../images/box5/box5_2.jpg';
import box5_3 from '../../images/box5/box5_3.jpg';
import box5_4 from '../../images/box5/box5_4.jpg';
import b61 from '../../images/box6/b61.jpg';
import b62 from '../../images/box6/b62.jpg';
import b63 from '../../images/box6/b63.jpg';
import b64 from '../../images/box6/b64.jpg';
import b71 from '../../images/box7/b71.jpg';
import b72 from '../../images/box7/b72.jpg';
import b73 from '../../images/box7/b73.jpg';
import b74 from '../../images/box7/b74.jpg';
import b81 from '../../images/box8/b81.jpg';
import b82 from '../../images/box8/b82.jpg';
import b83 from '../../images/box8/b83.jpg';
import b84 from '../../images/box8/b84.jpg';
import b91 from '../../images/box9/b91.jpg';
import b92 from '../../images/box9/b92.jpg';
import b93 from '../../images/box9/b93.jpg';
import b94 from '../../images/box9/b94.jpg';

function CategoryGrid() {
  const { t } = useLanguage();

  const categories = [
    {
      titleKey: 'category.gameOn',
      items: [
        {
          nameKey: 'category.gamingPcs',
          image: box2,
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingLaptops',
          image: box2,
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingSetups',
          image: box2,
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingAccessories',
          image: box2,
          category: 'electronics'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.fashionLess',
      items: [
        {
          nameKey: 'category.denimJeans',
          image: box3_1,
          category: 'fashion'
        },
        {
          nameKey: 'category.casualShirts',
          image: box3_2,
          category: 'fashion'
        },
        {
          nameKey: 'category.elegantDresses',
          image: box3_3,
          category: 'fashion'
        },
        {
          nameKey: 'category.casualShoes',
          image: box3_4,
          category: 'fashion'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.homeArrivals',
      items: [
        {
          nameKey: 'category.kitchenDining',
          image: box4_1,
          category: 'home'
        },
        {
          nameKey: 'category.homeImprovement',
          image: box4_2,
          category: 'home'
        },
        {
          nameKey: 'category.wallDecor',
          image: box4_3,
          category: 'home'
        },
        {
          nameKey: 'category.premiumBedding',
          image: box4_4,
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.homeEssentials',
      items: [
        {
          nameKey: 'category.cleaningTools',
          image: box5_1,
          category: 'home'
        },
        {
          nameKey: 'category.homeStorage',
          image: box5_2,
          category: 'home'
        },
        {
          nameKey: 'category.decorAccessories',
          image: box5_3,
          category: 'home'
        },
        {
          nameKey: 'category.kitchenEssentials',
          image: box5_4,
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.newYearDeals',
      items: [
        {
          nameKey: 'category.techGadgets',
          image: b61,
          category: 'electronics'
        },
        {
          nameKey: 'category.fashionDeals',
          image: b62,
          category: 'fashion'
        },
        {
          nameKey: 'category.premiumAccessories',
          image: b63,
          category: 'electronics'
        },
        {
          nameKey: 'category.smartHome',
          image: b64,
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.kitchenUnder',
      items: [
        {
          nameKey: 'category.cookwarePans',
          image: b71,
          category: 'home'
        },
        {
          nameKey: 'category.coffeeMakers',
          image: b72,
          category: 'home'
        },
        {
          nameKey: 'category.kitchenUtensils',
          image: b73,
          category: 'home'
        },
        {
          nameKey: 'category.diningServeware',
          image: b74,
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.toys',
      items: [
        {
          nameKey: 'category.plushToys',
          image: b81,
          category: 'toys'
        },
        {
          nameKey: 'category.rideOnVehicles',
          image: b82,
          category: 'toys'
        },
        {
          nameKey: 'category.learningToys',
          image: b83,
          category: 'toys'
        },
        {
          nameKey: 'category.constructionSets',
          image: b84,
          category: 'toys'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.gamingStore',
      items: [
        {
          nameKey: 'category.gamingMonitors',
          image: b91,
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingKeyboards',
          image: b92,
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingMice',
          image: b93,
          category: 'electronics'
        },
        {
          nameKey: 'category.headsetsAudio',
          image: b94,
          category: 'electronics'
        }
      ],
      featured: true
    }
  ];

  return (
    <div className="bg-gradient-to-b from-white via-gray-50 to-white py-8 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {categories.map((category, index) => (
            <CategoryBox
              key={index}
              title={t(category.titleKey)}
              items={category.items.map((item) => ({
                ...item,
                name: t(item.nameKey)
              }))}
              featured={category.featured}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryGrid;
