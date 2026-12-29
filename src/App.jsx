import { useCallback, useEffect, useState } from 'react';
import { initTilt } from './lib/tilt.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { ErrorState, LoadingState } from './components/StatusMessage.jsx';
import HomeView from './views/HomeView.jsx';
import ArticleView from './views/ArticleView.jsx';
import { useContent } from './hooks/useContent.js';
import { useDemoRequests } from './hooks/useDemoRequests.js';
import { preferredScrollBehavior } from './lib/motion.js';

export default function App() {
  const { status, data, error, reload } = useContent();
  const { requests, saveRequest, clearRequests, storageError } = useDemoRequests();
  const [openArticleId, setOpenArticleId] = useState(null);
  const [preselectedServiceId, setPreselectedServiceId] = useState('');
  useEffect(() => initTilt(), []);

  const goHome = useCallback(() => {
    setOpenArticleId(null);
    window.scrollTo({ top: 0, behavior: preferredScrollBehavior() });
  }, []);

  const requestService = useCallback((serviceId) => {
    setPreselectedServiceId(serviceId);
    document.getElementById('appointment')?.scrollIntoView({ behavior: preferredScrollBehavior() });
  }, []);

  const openArticle = data?.articles.find((a) => a.id === openArticleId) ?? null;

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header onHome={goHome} />
      <main id="main" tabIndex={-1}>
        {status === 'loading' ? (
          <div className="container section">
            <LoadingState label="Preparing calm care content…" />
          </div>
        ) : status === 'error' ? (
          <div className="container section">
            <ErrorState message={error?.message} onRetry={reload} />
          </div>
        ) : openArticle ? (
          <ArticleView
            article={openArticle}
            onBack={() => {
              setOpenArticleId(null);
              requestAnimationFrame(() =>
                document.getElementById('articles')?.scrollIntoView({ behavior: preferredScrollBehavior() }),
              );
            }}
          />
        ) : (
          <HomeView
            data={data}
            preselectedServiceId={preselectedServiceId}
            onRequestService={requestService}
            onOpenArticle={setOpenArticleId}
            requests={requests}
            onSaveRequest={saveRequest}
            onClearRequests={clearRequests}
            storageError={storageError}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
