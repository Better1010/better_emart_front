'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import GoUpButton from './GoUpButton';
import Hero from './pages/Hero/Hero';
import MaintenancePopup from './components/MaintenancePopup';
//import TempHome from './pages/TempHome/TempHome';

const Messenger = dynamic(() => import('@/components/messenger'), { ssr: false });
const ShowBasket = dynamic(() => import('./pages/basket/ShowBasket'), { ssr: false });

const InfoCards = dynamic(() => import('./pages/InfoCards/InfoCards'), {
  loading: () => <div className="h-60 bg-gray-50 animate-pulse" />
});
const Categories = dynamic(() => import('./pages/categories/Categories'), {
  loading: () => <div className="h-60 bg-gray-50 animate-pulse" />
});
const FeaturedProducts = dynamic(() => import('./pages/FeaturedProducts/FeaturedProducts'), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
});
const WeeklyDeals = dynamic(() => import('./pages/WeeklyDeals/WeeklyDeals'), {
  loading: () => <div className="h-60 bg-gray-50 animate-pulse" />
});
const Banner = dynamic(() => import('@/components/Banner/Banner'), {
  loading: () => <div className="h-64 bg-gray-100 animate-pulse" />
});
const BabyItem = dynamic(() => import('./pages/FiveSelCat/BabyItem'), {
  loading: () => <div className="h-60 bg-blue-50 animate-pulse" />
});
const Breakfast = dynamic(() => import('./pages/FiveSelCat/Breakfast'), {
  loading: () => <div className="h-60 bg-blue-50 animate-pulse" />
});
const DipsSpread = dynamic(() => import('./pages/FiveSelCat/DipsSpreads'), {
  loading: () => <div className="h-60 bg-blue-50 animate-pulse" />
});
const RefreshmentHaven = dynamic(() => import('./pages/FiveSelCat/RefreshmentHaven'), {
  loading: () => <div className="h-60 bg-blue-50 animate-pulse" />
});

export default function Home() {
  return (
    <div>
      {/* <MaintenancePopup /> */}
      <div className="main-content overflow-y-auto app">
        {/* Temporarily commented out sections */}
        <Hero />
        <Messenger />
        <InfoCards />
        <ShowBasket />
        <FeaturedProducts />
        <BabyItem />
        <Breakfast />
        <DipsSpread />
        <RefreshmentHaven />
        {/* Optional */}
        {/* <Categories /> */}
        {/* <WeeklyDeals /> */}
        {/* <Banner /> */}
        
        {/* New temporary home component */}
        {/* <Suspense fallback={<div className="flex items-center justify-center py-16">Loading...</div>}>
          <TempHome />
        </Suspense> */}
      </div>
      <GoUpButton />
    </div>
  );
}
