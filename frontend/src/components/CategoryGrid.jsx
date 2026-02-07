import React from 'react';
import CategoryBox from './CategoryBox';
import { useLanguage } from '../context/LanguageContext.jsx';

function CategoryGrid() {
  const { t } = useLanguage();

  const categories = [
    {
      titleKey: 'category.gameOn',
      items: [
        {
          nameKey: 'category.gamingPcs',
          image: '/images/box2.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingLaptops',
          image: '/images/box9/b92.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingSetups',
          image: '/images/box9/b93.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingAccessories',
          image: '/images/box9/b94.jpg',
          category: 'electronics'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.homeEssentials',
      items: [
        {
          nameKey: 'category.cleaningTools',
          image: '/images/box3/box3_1.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.homeStorage',
          image: '/images/box3/box3_2.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.decorAccessories',
          image: '/images/box3/box3_3.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.kitchenEssentials',
          image: '/images/box3/box3_4.jpg',
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.homeArrivals',
      items: [
        {
          nameKey: 'category.kitchenDining',
          image: '/images/box4/box4_1.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.homeImprovement',
          image: '/images/box4/box4_2.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.wallDecor',
          image: '/images/box4/box4_3.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.premiumBedding',
          image: '/images/box4/box4_4.jpg',
          category: 'home'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.fashionLess',
      items: [
        {
          nameKey: 'category.denimJeans',
          image: '/images/box5/box5_1.jpg',
          category: 'fashion'
        },
        {
          nameKey: 'category.casualShirts',
          image: '/images/shirt.jpg',
          category: 'fashion'
        },
        {
          nameKey: 'category.elegantDresses',
          image: '/images/box5/box5_3.jpg',
          category: 'fashion'
        },
        {
          nameKey: 'category.casualShoes',
          image: '/images/box5/box5_4.jpg',
          category: 'fashion'
        }
      ],
      featured: true
    },
    {
      titleKey: 'category.newYearDeals',
      items: [
        {
          nameKey: 'category.techGadgets',
          image: '/images/box6/b61.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.fashionDeals',
          image: '/images/box6/b62.jpg',
          category: 'fashion'
        },
        {
          nameKey: 'category.premiumAccessories',
          image: '/images/box6/b63.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.smartHome',
          image: '/images/box6/b64.jpg',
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
          image: '/images/box7/b71.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.coffeeMakers',
          image: '/images/coffee_machine.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.kitchenUtensils',
          image: '/images/box7/b73.jpg',
          category: 'home'
        },
        {
          nameKey: 'category.diningServeware',
          image: '/images/box7/b74.jpg',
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
          image: '/images/box8/b81.jpg',
          category: 'toys'
        },
        {
          nameKey: 'category.rideOnVehicles',
          image: '/images/box8/b82.jpg',
          category: 'toys'
        },
        {
          nameKey: 'category.learningToys',
          image: '/images/box8/b83.jpg',
          category: 'toys'
        },
        {
          nameKey: 'category.constructionSets',
          image: '/images/box8/b84.jpg',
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
          image: '/images/box9/b91.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingKeyboards',
          image: '/images/box9/b92.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.gamingMice',
          image: '/images/box9/b93.jpg',
          category: 'electronics'
        },
        {
          nameKey: 'category.headsetsAudio',
          image: '/images/box9/b94.jpg',
          category: 'electronics'
        }
      ],
      featured: true
    }
  ];

  return (
    <div className="bg-gradient-to-b from-gray-100 to-white py-8 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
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
