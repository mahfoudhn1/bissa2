"use client";
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Sidebar from './sidebar';
import DashboardHeader from './header';
import Overview from './overview';
import CollectesView from './collectes';
import ImpactView from './impact';
import { api, ApiError } from '../lib/api';
import type {
  CollectionFilters,
  CollectionRecord,
  CollectionStats,
  DashboardData,
  NewCollectionInput,
} from '../lib/api';
import { logout } from '../../redux/authSlice';
import type { AppDispatch, RootState } from '../../redux/store';

const COLLECTIONS_PAGE_SIZE = 10;

const LoadingState = () => (
  <div className="p-10 space-y-10 animate-pulse">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[0, 1, 2, 3].map((index) => (
        <div key={index} className="h-44 bg-white rounded-[32px] border border-gray-100" />
      ))}
    </div>
    <div className="h-80 bg-white rounded-[40px] border border-gray-100" />
  </div>
);

const SettingsView = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  const rows = [
    { label: "Nom", value: user?.name ?? "—" },
    { label: "Email", value: user?.email ?? "—" },
    { label: "Organisation", value: user?.organization || "—" },
    { label: "Plan", value: user?.plan ?? "Expert" },
  ];

  return (
    <div className="p-10">
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-10 max-w-2xl">
        <h3 className="text-[#083344] font-black uppercase tracking-tighter text-lg">Paramètres du compte</h3>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 mb-8">
          Informations synchronisées avec l&apos;API Bissa
        </p>

        <dl className="divide-y divide-gray-50">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-4">
              <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{row.label}</dt>
              <dd className="text-sm font-bold text-[#083344]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default function UserDashboard() {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [activeView, setActiveView] = useState('dashboard');
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [stats, setStats] = useState<CollectionStats | null>(null);
  const [collections, setCollections] = useState<CollectionRecord[]>([]);
  const [collectionCount, setCollectionCount] = useState(0);
  const [collectionPage, setCollectionPage] = useState(1);
  const [filters, setFilters] = useState<CollectionFilters>({ status: '', search: '' });
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState('');
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const handleUnauthorized = useCallback(() => {
    dispatch(logout());
    router.replace('/login');
  }, [dispatch, router]);

  useEffect(() => {
    if (!isLoggedIn || !token) {
      router.replace('/login');
    }
  }, [isLoggedIn, token, router]);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;

    Promise.all([api.dashboard(token), api.collectionStats(token)])
      .then(([dashboardData, collectionStats]) => {
        if (!active) return;
        setDashboard(dashboardData);
        setStats(collectionStats);
        setError('');
      })
      .catch((err) => {
        if (!active) return;

        if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
          handleUnauthorized();
          return;
        }

        setError(
          err instanceof ApiError ? err.message : 'Impossible de charger vos données.'
        );
      })
      .finally(() => {
        if (active) setInitialLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, reloadKey, handleUnauthorized]);

  useEffect(() => {
    if (!token) {
      return;
    }

    let active = true;

    api
      .collections(token, {
        ...filters,
        page: collectionPage,
        page_size: COLLECTIONS_PAGE_SIZE,
      })
      .then((result) => {
        if (!active) return;
        setCollections(result.results);
        setCollectionCount(result.count);
        setListError('');

        const lastPage = Math.max(1, Math.ceil(result.count / COLLECTIONS_PAGE_SIZE));
        if (collectionPage > lastPage) {
          setListLoading(true);
          setCollectionPage(lastPage);
        }
      })
      .catch((err) => {
        if (!active) return;

        if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
          handleUnauthorized();
          return;
        }

        setListError(
          err instanceof ApiError ? err.message : 'Impossible de charger les collectes.'
        );
      })
      .finally(() => {
        if (active) setListLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, collectionPage, filters, reloadKey, handleUnauthorized]);

  const handleFiltersChange = (nextFilters: CollectionFilters) => {
    setListLoading(true);
    setCollectionPage(1);
    setFilters(nextFilters);
  };

  const handlePageChange = (nextPage: number) => {
    setListLoading(true);
    setCollectionPage(nextPage);
  };

  const handleRetry = () => {
    setInitialLoading(true);
    setListLoading(true);
    setError('');
    setListError('');
    setReloadKey((key) => key + 1);
  };

  const handleCreateCollection = async (payload: NewCollectionInput) => {
    if (!token) {
      throw new ApiError('Session expirée. Reconnectez-vous.', 401);
    }

    let created: CollectionRecord;
    try {
      created = await api.createCollection(token, payload);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        handleUnauthorized();
      }
      throw err;
    }

    const term = filters.search.trim().toLowerCase();
    const matchesFilters =
      (!filters.status || created.status === filters.status) &&
      (!term ||
        `${created.reference} ${created.material}`.toLowerCase().includes(term));

    if (matchesFilters) {
      if (collectionPage === 1) {
        setCollections((current) =>
          [created, ...current].slice(0, COLLECTIONS_PAGE_SIZE)
        );
        setCollectionCount((current) => current + 1);
      } else {
        setListLoading(true);
        setCollectionPage(1);
      }
    }

    api
      .dashboard(token)
      .then((freshDashboard) => setDashboard(freshDashboard))
      .catch(() => undefined);
    api
      .collectionStats(token)
      .then((freshStats) => setStats(freshStats))
      .catch(() => undefined);
  };

  if (!isLoggedIn || !token) {
    return <div className="min-h-screen bg-[#F8F9FA]" />;
  }

  const renderContent = () => {
    if (initialLoading) {
      return <LoadingState />;
    }

    if (error) {
      return (
        <div className="p-10">
          <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-10 text-center max-w-xl mx-auto">
            <p className="text-sm font-bold text-red-500 mb-6">{error}</p>
            <button
              onClick={handleRetry}
              className="rounded-full bg-[#083344] px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-[#00674F] transition-all"
            >
              Réessayer
            </button>
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'dashboard':
        return dashboard ? <Overview data={dashboard} /> : null;
      case 'collectes':
        return (
          <CollectesView
            collections={collections}
            stats={stats}
            count={collectionCount}
            page={collectionPage}
            pageSize={COLLECTIONS_PAGE_SIZE}
            filters={filters}
            loading={listLoading}
            error={listError}
            onFiltersChange={handleFiltersChange}
            onPageChange={handlePageChange}
            onCreate={handleCreateCollection}
          />
        );
      case 'points':
        return dashboard ? <ImpactView impact={dashboard.impact} /> : null;
      case 'settings':
        return <SettingsView />;
      default:
        return dashboard ? <Overview data={dashboard} /> : null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex">
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        plan={user?.plan}
        nextCollection={dashboard?.impact.next_collection}
      />

      <main className="flex-grow lg:ml-64 ml-0">
        <DashboardHeader />

        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
