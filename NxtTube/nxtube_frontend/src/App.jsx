import { observer } from 'mobx-react-lite'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Login from './components/Login'
import { Routes, Route } from 'react-router-dom'
import Feed from './components/Feed'
import VideoPage from './components/VideoPage'
import NotFound from './components/NotFound/NotFound'
import SearchNotFound from './components/NotFound/SearchNotFound'
import Banner from './components/Banner/Banner'
import { useStore } from './stores/StoreContext'

const App = observer(() => {
  const { authStore, uiStore } = useStore();

  if (!authStore.isAuthenticated) {
    return <Login />;
  }

  return (
    <div style={{ fontFamily: 'Roboto' }}>
      <Navbar onLogout={() => authStore.logout()} />
      <div style={{ display: 'flex' }}>
        <Sidebar className="side-bar"/>

        <div className="main-content" style={{ flex: 1 }}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  {uiStore.showBanner && <Banner setShowBanner={(show) => uiStore.setShowBanner(show)} />}
                  <Feed />
                </>
              }
            />
            <Route path="/trending-videos" element={<NotFound />} />
            <Route path="/gaming-videos" element={<NotFound />} />
            <Route path="/saved-videos" element={<NotFound />} />
            <Route path="/no-result-matched" element={<SearchNotFound />} />
            <Route path="/video/:id" element={<VideoPage />} />
          </Routes>
        </div>
      </div>
    </div>
  )
});

export default App
