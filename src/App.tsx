import { Suspense, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { HomePage } from './pages/HomePage';
import { ScrollToTop } from './components/ScrollToTop';
import { BackToTop } from './components/BackToTop';
import { CookieConsent } from './components/CookieConsent';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteErrorBoundary } from './components/RouteErrorBoundary';
import { SkipToContent } from './components/SkipToContent';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { CartDrawer } from './components/CartDrawer';
import { PWAPrompt } from './components/PWAPrompt';
import { PageTransition } from './components/PageTransition';
import { lazyWithRetry } from './utils/lazyWithRetry';
import {
  ShopPageSkeleton,
  ProductPageFullSkeleton,
  ContentPageSkeleton,
  AuthPageSkeleton,
  CartPageSkeleton,
} from './components/Skeletons';

// Lazy-loaded pages with automatic retry on chunk-load failures
const ShopPage = lazyWithRetry(() => import('./pages/ShopPage').then(m => ({ default: m.ShopPage })));
const ProductPage = lazyWithRetry(() => import('./pages/ProductPage').then(m => ({ default: m.ProductPage })));
const CartPage = lazyWithRetry(() => import('./pages/CartPage').then(m => ({ default: m.CartPage })));
const CheckoutPage = lazyWithRetry(() => import('./pages/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const OrderSuccessPage = lazyWithRetry(() => import('./pages/OrderSuccessPage').then(m => ({ default: m.OrderSuccessPage })));
const SearchPage = lazyWithRetry(() => import('./pages/SearchPage').then(m => ({ default: m.SearchPage })));
const WishlistPage = lazyWithRetry(() => import('./pages/WishlistPage').then(m => ({ default: m.WishlistPage })));
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const DeliveryReturnsPage = lazyWithRetry(() => import('./pages/DeliveryReturnsPage').then(m => ({ default: m.DeliveryReturnsPage })));
const FAQPage = lazyWithRetry(() => import('./pages/FAQPage').then(m => ({ default: m.FAQPage })));
const SizeGuidePage = lazyWithRetry(() => import('./pages/SizeGuidePage').then(m => ({ default: m.SizeGuidePage })));
const LoginPage = lazyWithRetry(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazyWithRetry(() => import('./pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const AccountPage = lazyWithRetry(() => import('./pages/AccountPage').then(m => ({ default: m.AccountPage })));
const ForgotPasswordPage = lazyWithRetry(() => import('./pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazyWithRetry(() => import('./pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage').then(m => ({ default: m.TermsPage })));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

/** Wraps a lazy-loaded route with error boundary + suspense skeleton */
function LazyRoute({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </RouteErrorBoundary>
  );
}

export function App() {
  return (
    <ErrorBoundary>
    <ToastProvider>
    <CartProvider>
    <WishlistProvider>
    <AuthProvider>
      <Router>
        <SkipToContent />
        <ScrollToTop />
        <PageTransition>
        <Routes>
          <Route path="/" element={<RouteErrorBoundary><HomePage /></RouteErrorBoundary>} />
          <Route path="/shop" element={<LazyRoute fallback={<ShopPageSkeleton />}><ShopPage /></LazyRoute>} />
          <Route path="/shop/:category" element={<LazyRoute fallback={<ShopPageSkeleton />}><ShopPage /></LazyRoute>} />
          <Route path="/product/:id" element={<LazyRoute fallback={<ProductPageFullSkeleton />}><ProductPage /></LazyRoute>} />
          <Route path="/cart" element={<LazyRoute fallback={<CartPageSkeleton />}><CartPage /></LazyRoute>} />
          <Route path="/checkout" element={<LazyRoute fallback={<ContentPageSkeleton />}><CheckoutPage /></LazyRoute>} />
          <Route path="/success" element={<LazyRoute fallback={<ContentPageSkeleton />}><OrderSuccessPage /></LazyRoute>} />
          <Route path="/search" element={<LazyRoute fallback={<ShopPageSkeleton />}><SearchPage /></LazyRoute>} />
          <Route path="/wishlist" element={<LazyRoute fallback={<ContentPageSkeleton />}><WishlistPage /></LazyRoute>} />
          <Route path="/about" element={<LazyRoute fallback={<ContentPageSkeleton />}><AboutPage /></LazyRoute>} />
          <Route path="/contact" element={<LazyRoute fallback={<ContentPageSkeleton />}><ContactPage /></LazyRoute>} />
          <Route path="/delivery-returns" element={<LazyRoute fallback={<ContentPageSkeleton />}><DeliveryReturnsPage /></LazyRoute>} />
          <Route path="/faq" element={<LazyRoute fallback={<ContentPageSkeleton />}><FAQPage /></LazyRoute>} />
          <Route path="/size-guide" element={<LazyRoute fallback={<ContentPageSkeleton />}><SizeGuidePage /></LazyRoute>} />
          <Route path="/login" element={<LazyRoute fallback={<AuthPageSkeleton />}><LoginPage /></LazyRoute>} />
          <Route path="/register" element={<LazyRoute fallback={<AuthPageSkeleton />}><RegisterPage /></LazyRoute>} />
          <Route path="/account" element={<LazyRoute fallback={<ContentPageSkeleton />}><AccountPage /></LazyRoute>} />
          <Route path="/forgot-password" element={<LazyRoute fallback={<AuthPageSkeleton />}><ForgotPasswordPage /></LazyRoute>} />
          <Route path="/reset-password" element={<LazyRoute fallback={<AuthPageSkeleton />}><ResetPasswordPage /></LazyRoute>} />
          <Route path="/privacy-policy" element={<LazyRoute fallback={<ContentPageSkeleton />}><PrivacyPolicyPage /></LazyRoute>} />
          <Route path="/terms" element={<LazyRoute fallback={<ContentPageSkeleton />}><TermsPage /></LazyRoute>} />
          <Route path="*" element={<Suspense fallback={null}><NotFoundPage /></Suspense>} />
        </Routes>
        </PageTransition>
        <CartDrawer />
        <BackToTop />
        <CookieConsent />
        <ExitIntentPopup />
        <PWAPrompt />
      </Router>
    </AuthProvider>
    </WishlistProvider>
    </CartProvider>
    </ToastProvider>
    </ErrorBoundary>
  );
}
