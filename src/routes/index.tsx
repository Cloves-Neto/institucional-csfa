import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { isAdmissionsCampaignOpen } from "@/features/admissions";

const HomePage = lazy(() => import("@/pages/Home"));
const EducacaoInfantil = lazy(() => import("@/pages/EducacaoInfantil"));
const EnsinoFundamental1 = lazy(() => import("@/pages/EnsinoFundamental1"));
const EnsinoFundamental2 = lazy(() => import("@/pages/EnsinoFundamental2"));
const EnsinoMedio = lazy(() => import("@/pages/EnsinoMedio"));
const EnsinoPolivalente = lazy(() => import("@/pages/EnsinoPolivalente"));
const Extracurriculares = lazy(() => import("@/pages/Extracurriculares"));
const TecnologiaEducacional = lazy(() => import("@/pages/TecnologiaEducacional"));
const AulaDeRobotica = lazy(() => import("@/pages/AulaDeRobotica"));
const Matriculas = lazy(() => import("@/pages/Matriculas"));
const Contato = lazy(() => import("@/pages/Contato"));
const Sobre = lazy(() => import("@/pages/Sobre"));
const PropostaPedagogica = lazy(() => import("@/pages/PropostaPedagogica"));
const SistemaEduc = lazy(() => import("@/pages/SistemaEduc"));
const PortalSas = lazy(() => import("@/pages/PortalSas"));
const CalendarioEscolar = lazy(() => import("@/pages/CalendarioEscolar"));
const ListaMateriais = lazy(() => import("@/pages/ListaMateriais"));
const Biblioteca = lazy(() => import("@/pages/Biblioteca"));
const Magazine = lazy(() => import("@/pages/Magazine"));
const Noticias = lazy(() => import("@/pages/Noticias"));
const NoticiaDetail = lazy(() => import("@/pages/NoticiaDetail"));
const Galeria = lazy(() => import("@/pages/Galeria"));
const GaleriaEvento = lazy(() => import("@/pages/GaleriaEvento"));

function withSuspense(element: ReactNode) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm font-medium text-slate-500">
          Carregando...
        </div>
      }
    >
      {element}
    </Suspense>
  );
}

function AdmissionsGuard({ children }: { children: ReactNode }) {
  if (!isAdmissionsCampaignOpen()) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: "educacao-infantil", element: withSuspense(<EducacaoInfantil />) },
      { path: "ensino-fundamental-1", element: withSuspense(<EnsinoFundamental1 />) },
      { path: "ensino-fundamental-2", element: withSuspense(<EnsinoFundamental2 />) },
      { path: "ensino-medio", element: withSuspense(<EnsinoMedio />) },
      { path: "ensino-polivalente", element: withSuspense(<EnsinoPolivalente />) },
      { path: "aula-de-robotica", element: withSuspense(<AulaDeRobotica />) },
      { path: "robotica", element: <Navigate to="/aula-de-robotica" replace /> },
      { path: "extracurriculares", element: withSuspense(<Extracurriculares />) },
      { path: "tecnologia-educacional", element: withSuspense(<TecnologiaEducacional />) },
      {
        path: "matriculas",
        element: <AdmissionsGuard>{withSuspense(<Matriculas />)}</AdmissionsGuard>,
      },
      { path: "contato", element: withSuspense(<Contato />) },
      { path: "sobre", element: withSuspense(<Sobre />) },
      { path: "proposta-pedagogica", element: withSuspense(<PropostaPedagogica />) },
      { path: "sistema-educacional", element: withSuspense(<SistemaEduc />) },
      { path: "portal-sas", element: withSuspense(<PortalSas />) },
      { path: "calendario-escolar", element: withSuspense(<CalendarioEscolar />) },
      { path: "lista-de-materiais", element: withSuspense(<ListaMateriais />) },
      { path: "lista-materiais", element: <Navigate to="/lista-de-materiais" replace /> },
      { path: "biblioteca", element: withSuspense(<Biblioteca />) },
      { path: "magazine", element: withSuspense(<Magazine />) },
      { path: "noticias", element: withSuspense(<Noticias />) },
      { path: "noticias/:slug", element: withSuspense(<NoticiaDetail />) },
      { path: "galeria", element: withSuspense(<Galeria />) },
      { path: "galeria/:slug", element: withSuspense(<GaleriaEvento />) },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
