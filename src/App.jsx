import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { PageLoader } from './components/ui/States'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const Product = lazy(() => import('./pages/Product'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const page = (el) => <Suspense fallback={<PageLoader />}>{el}</Suspense>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={page(<Shop />)} />
        <Route path="product/:slug" element={page(<Product />)} />
        <Route path="cart" element={page(<Cart />)} />
        <Route path="checkout" element={page(<Checkout />)} />
        <Route path="wishlist" element={page(<Wishlist />)} />
        <Route path="about" element={page(<About />)} />
        <Route path="contact" element={page(<Contact />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  )
}
