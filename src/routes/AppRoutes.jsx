import MainLayout from "../layouts/MainLayout"
import Home from '../components/home/Home'
import { Route, Routes } from 'react-router-dom'
import History from '../pages/History'
import Temples from '../pages/Temples'
import Culture from '../pages/Culture'
import Articles from '../pages/Articles'
import About from '../pages/About'
import Contact from '../pages/Contact'
import NotFound from '../components/NotFound'
import ArticleDetail from "../pages/ArticleDetail"
import SavedArticles from "../pages/SavedArticles"
function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/temples" element={<Temples />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:id" element={<ArticleDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/saved-articles" element={<SavedArticles />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default AppRoutes;
