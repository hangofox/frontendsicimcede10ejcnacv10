import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent), title: 'Acceso | SICIM' },
  {
    path: 'recuperacion-contrasena-acceso-usuario',
    loadComponent: () => import('./pages/recuperacion-contrasena-acceso-usuario/recuperacion-contrasena-acceso-usuario.component').then(m => m.RecuperacionContrasenaAccesoUsuarioComponent),
    title: 'Restablecer contraseña | SICIM'
  },
  {
    path: 'seguimiento-olvido-contrasena',
    loadComponent: () => import('./pages/seguimiento-olvido-contrasena/seguimiento-olvido-contrasena.component').then(m => m.SeguimientoOlvidoContrasenaComponent),
    title: 'Recuperación de contraseña | SICIM'
  },
  {
    path: '',
    loadComponent: () => import('./pages/index/index.component').then(m => m.IndexComponent),
    canActivate: [authGuard],
    children: [
      { path: 'inicio', loadComponent: () => import('./pages/inicio/inicio.component').then(m => m.InicioComponent), title: 'Inicio | SICIM' },
      {
        path: 'digei',
        children: [
          { path: '', loadComponent: () => import('./pages/digei/digei.component').then(m => m.DigeiComponent), title: 'DIGEI | SICIM' },
          { path: 'consolidaciones', loadComponent: () => import('./pages/digei/consolidaciones/consolidaciones.component').then(m => m.ConsolidacionesComponent), title: 'Consolidaciones | SICIM' },
          {
            //SOLICITUDES DE CONSTRUCCIONES NUEVAS Y DE MANTENIMIENTOS SON SUBMODULOS DE CONSTRUCCIONES Y MANTENIMIENTOS, TANTO EN CARPETAS COMO EN NAVEGACION.
            path: 'construcciones-mantenimientos',
            children: [
              { path: '', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/construcciones-mantenimientos.component').then(m => m.ConstruccionesMantenimientosComponent), title: 'Construcciones y mantenimientos | SICIM' },
              //SOLICITUDES DE CONSTRUCCIONES NUEVAS (TIPO CONSTRUCCIÓN OBRA NUEVA DE INFRAESTRUCTURA DE TABLA_TIPOS_SOLICITUDES_INFRAESTRUCTURAS):
              { path: 'solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas.component').then(m => m.ListadoSolicitudesConstruccionesNuevasComponent), title: 'Solicitudes de construcción nueva | SICIM' },
              { path: 'solicitudes-construcciones-nuevas', redirectTo: 'solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', pathMatch: 'full' },
              //SOLICITUDES DE CONSTRUCCIONES NUEVAS AVALADAS (EN ESTADO ASIGNACION, APROBACION O RECHAZADO):
              { path: 'solicitudes-construcciones-nuevas-avaladas/listado-solic-const-nuev-avaladas', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/solicitudes-construcciones-nuevas-avaladas/listado-solic-const-nuev-avaladas/listado-solic-const-nuev-avaladas.component').then(m => m.ListadoSolicitudesConstruccionesNuevasAvaladasComponent), title: 'Avales de construcción nueva | SICIM' },
              { path: 'solicitudes-construcciones-nuevas-avaladas', redirectTo: 'solicitudes-construcciones-nuevas-avaladas/listado-solic-const-nuev-avaladas', pathMatch: 'full' },
              //MANTENIMIENTOS DE INFRAESTRUCTURAS (MANTENIMIENTO, SOLICITUD, AVAL E HISTORIAL DE MANTENIMIENTO DE INFRAESTRUCTURA):
              //SE ANIDA PARA QUE LA RUTA DE NAVEGACIÓN DE SUS LISTADOS MUESTRE DIGEI » CONSTRUCCIONES Y MANTENIMIENTOS » MANTENIMIENTOS DE
              //INFRAESTRUCTURAS » LISTADO (LA ETIQUETA DE ESTE NIVEL SALE DEL title DE SU HIJO DE CAMINO VACÍO):
              {
                path: 'mantenimientos-infraestructuras',
                children: [
                  { path: '', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/mantenimientos-infraestructuras/mantenimientos-infraestructuras.component').then(m => m.MantenimientosInfraestructurasComponent), title: 'Mantenimientos de infraestructuras | SICIM' },
                  //SOLICITUDES DE MANTENIMIENTOS (ROMBO DE SOLICITUD; TIPO MANTENIMIENTO DE INFRAESTRUCTURA DE TABLA_TIPOS_SOLICITUDES_INFRAESTRUCTURAS):
                  { path: 'solic-mttos/listado-solicitudes-mantenimientos', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/mantenimientos-infraestructuras/solic-mttos/listado-solicitudes-mantenimientos/listado-solicitudes-mantenimientos.component').then(m => m.ListadoSolicitudesMantenimientosComponent), title: 'Solicitudes de mantenimientos | SICIM' },
                  { path: 'solic-mttos', redirectTo: 'solic-mttos/listado-solicitudes-mantenimientos', pathMatch: 'full' },
                  //SOLICITUDES DE MANTENIMIENTOS AVALADOS (ROMBO DE AVAL; EN ESTADO ASIGNACION, APROBACION O RECHAZADO):
                  { path: 'solic-mttos-avalados/listado-solicitudes-mantenimientos-avalados', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/mantenimientos-infraestructuras/solic-mttos-avalados/listado-solicitudes-mantenimientos-avalados/listado-solicitudes-mantenimientos-avalados.component').then(m => m.ListadoSolicitudesMantenimientosAvaladosComponent), title: 'Avales de mantenimientos | SICIM' },
                  { path: 'solic-mttos-avalados', redirectTo: 'solic-mttos-avalados/listado-solicitudes-mantenimientos-avalados', pathMatch: 'full' },
                  //FORMULARIO DE MANTENIMIENTO DE INFRAESTRUCTURA (ROMBO DE MANTENIMIENTO; CREA Y, CON ?modo=modificar|eliminar&id=N DESDE EL
                  //LISTADO DEL HISTORIAL, MODIFICA Y ELIMINA). mantenimientos-infraest SIN MÁS SEGMENTOS LLEVA AL FORMULARIO:
                  { path: 'mantenimientos-infraest/add-upd-del-hist-mtto-infraest', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/mantenimientos-infraestructuras/mantenimientos-infraest/add-upd-del-hist-mtto-infraest/add-upd-del-hist-mtto-infraest.component').then(m => m.AddUpdDelHistorialMantenimientoInfraestComponent), title: 'Mantenimiento de infraestructura | SICIM' },
                  { path: 'mantenimientos-infraest', redirectTo: 'mantenimientos-infraest/add-upd-del-hist-mtto-infraest', pathMatch: 'full' },
                  //HISTORIAL DE MANTENIMIENTOS DE INFRAESTRUCTURAS (ROMBO DE HISTORIAL):
                  { path: 'historial-mantenimientos-infraest/listado-hist-mttos-infraest', loadComponent: () => import('./pages/digei/construcciones-mantenimientos/mantenimientos-infraestructuras/historial-mantenimientos-infraest/listado-hist-mttos-infraest/listado-hist-mttos-infraest.component').then(m => m.ListadoHistorialMantenimientosInfraestComponent), title: 'Historial de mantenimientos de infraestructuras | SICIM' },
                  { path: 'historial-mantenimientos-infraest', redirectTo: 'historial-mantenimientos-infraest/listado-hist-mttos-infraest', pathMatch: 'full' }
                ]
              },
              //LAS DIRECCIONES ANTERIORES DE SOLICITUDES Y AVALES DE MANTENIMIENTOS (ANTES DE PASAR A MANTENIMIENTOS DE INFRAESTRUCTURAS) LLEVAN A LAS NUEVAS:
              { path: 'solicitudes-mantenimientos/listado-solicitudes-mantenimientos', redirectTo: 'mantenimientos-infraestructuras/solic-mttos/listado-solicitudes-mantenimientos', pathMatch: 'full' },
              { path: 'solicitudes-mantenimientos', redirectTo: 'mantenimientos-infraestructuras/solic-mttos/listado-solicitudes-mantenimientos', pathMatch: 'full' },
              { path: 'solicitudes-mantenimientos-avalados/listado-solicitudes-mantenimientos-avalados', redirectTo: 'mantenimientos-infraestructuras/solic-mttos-avalados/listado-solicitudes-mantenimientos-avalados', pathMatch: 'full' },
              { path: 'solicitudes-mantenimientos-avalados', redirectTo: 'mantenimientos-infraestructuras/solic-mttos-avalados/listado-solicitudes-mantenimientos-avalados', pathMatch: 'full' },
              //LAS DIRECCIONES ANTERIORES DE SOLICITUDES DE INFRAESTRUCTURAS LLEVAN A LAS DE CONSTRUCCIONES NUEVAS:
              { path: 'solicitudes-infraestructuras/listado-solicitudes-infraestructuras', redirectTo: 'solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', pathMatch: 'full' },
              { path: 'solicitudes-infraestructuras', redirectTo: 'solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', pathMatch: 'full' },
              { path: 'solicitudes-infraestructuras-avaladas/listado-solicitudes-infraestructuras-avaladas', redirectTo: 'solicitudes-construcciones-nuevas-avaladas/listado-solic-const-nuev-avaladas', pathMatch: 'full' },
              { path: 'solicitudes-infraestructuras-avaladas', redirectTo: 'solicitudes-construcciones-nuevas-avaladas/listado-solic-const-nuev-avaladas', pathMatch: 'full' }
            ]
          },
          {
            //APOYOS DE ATENCIÓN Y PREVENCIÓN DE EMERGENCIAS Y DESASTRES Y APOYOS EN OBRAS, REDUCCIÓN Y MITIGACIÓN DE RIESGOS Y DESASTRES SON
            //SUBMODULOS DE GESTIÓN DEL RIESGO, TANTO EN CARPETAS COMO EN NAVEGACION.
            path: 'gestion-riesgo',
            children: [
              { path: '', loadComponent: () => import('./pages/digei/gestion-riesgo/gestion-riesgo.component').then(m => m.GestionRiesgoComponent), title: 'Gestión del riesgo | SICIM' },
              { path: 'apoyos-atenc-prev-emerg-desast/listado-apoyos-atenc-prev-emerg-desast', loadComponent: () => import('./pages/digei/gestion-riesgo/apoyos-atenc-prev-emerg-desast/listado-apoyos-atenc-prev-emerg-desast/listado-apoyos-atenc-prev-emerg-desast.component').then(m => m.ListadoApoyosAtencPrevEmergDesastComponent), title: 'Informes de apoyos en atención y prevención de emergencias y desastres | SICIM' },
              { path: 'apoyos-atenc-prev-emerg-desast', redirectTo: 'apoyos-atenc-prev-emerg-desast/listado-apoyos-atenc-prev-emerg-desast', pathMatch: 'full' },
              { path: 'apoyos-obr-red-mitig-gest-riesg-desast/listado-apoyos-obr-red-mitig-gest-riesg-desast', loadComponent: () => import('./pages/digei/gestion-riesgo/apoyos-obr-red-mitig-gest-riesg-desast/listado-apoyos-obr-red-mitig-gest-riesg-desast/listado-apoyos-obr-red-mitig-gest-riesg-desast.component').then(m => m.ListadoApoyosObrRedMitigGestRiesgDesastComponent), title: 'Informes de apoyos en obras, reducción y mitigación de riesgos y desastres | SICIM' },
              { path: 'apoyos-obr-red-mitig-gest-riesg-desast', redirectTo: 'apoyos-obr-red-mitig-gest-riesg-desast/listado-apoyos-obr-red-mitig-gest-riesg-desast', pathMatch: 'full' }
            ]
          },
          {
            //SOLICITUDES DE OBRAS NUEVAS Y DE MANTENIMIENTOS DE SANEAMIENTO BÁSICO (Y SUS AVALES) SON SUBMODULOS DE GESTIÓN AMBIENTAL, TANTO EN CARPETAS COMO EN
            //NAVEGACION.
            path: 'gestion-ambiental',
            children: [
              { path: '', loadComponent: () => import('./pages/digei/gestion-ambiental/gestion-ambiental.component').then(m => m.GestionAmbientalComponent), title: 'Gestión ambiental | SICIM' },
              { path: 'solicitudes-obras-nuevas-san-bas/listado-solicitudes-obras-nuevas-san-bas', loadComponent: () => import('./pages/digei/gestion-ambiental/solicitudes-obras-nuevas-san-bas/listado-solicitudes-obras-nuevas-san-bas/listado-solicitudes-obras-nuevas-san-bas.component').then(m => m.ListadoSolicitudesObrasNuevasSaneamientosBasicosComponent), title: 'Solicitudes de obras nuevas de saneamiento básico | SICIM' },
              { path: 'solicitudes-obras-nuevas-san-bas', redirectTo: 'solicitudes-obras-nuevas-san-bas/listado-solicitudes-obras-nuevas-san-bas', pathMatch: 'full' },
              { path: 'solicitudes-obras-nuevas-san-bas-av/listado-solicitudes-obras-nuevas-san-bas-av', loadComponent: () => import('./pages/digei/gestion-ambiental/solicitudes-obras-nuevas-san-bas-av/listado-solicitudes-obras-nuevas-san-bas-av/listado-solicitudes-obras-nuevas-san-bas-av.component').then(m => m.ListadoSolicitudesObrasNuevasSaneamientosBasicosAvaladosComponent), title: 'Avales de obras nuevas de saneamiento básico | SICIM' },
              { path: 'solicitudes-obras-nuevas-san-bas-av', redirectTo: 'solicitudes-obras-nuevas-san-bas-av/listado-solicitudes-obras-nuevas-san-bas-av', pathMatch: 'full' },
              //SOLICITUDES DE MANTENIMIENTOS DE SANEAMIENTO BÁSICO (TIPO MANTENIMIENTO DE SANEAMIENTO BÁSICO DE TABLA_TIPOS_SOLICITUDES_INFRAESTRUCTURAS):
              { path: 'solicitudes-mantenimientos-san-bas/listado-solicitudes-mantenimientos-san-bas', loadComponent: () => import('./pages/digei/gestion-ambiental/solicitudes-mantenimientos-san-bas/listado-solicitudes-mantenimientos-san-bas/listado-solicitudes-mantenimientos-san-bas.component').then(m => m.ListadoSolicitudesMantenimientosSaneamientosBasicosComponent), title: 'Solicitudes de mantenimientos de saneamiento básico | SICIM' },
              { path: 'solicitudes-mantenimientos-san-bas', redirectTo: 'solicitudes-mantenimientos-san-bas/listado-solicitudes-mantenimientos-san-bas', pathMatch: 'full' },
              //SOLICITUDES DE MANTENIMIENTOS DE SANEAMIENTO BÁSICO AVALADOS (EN ESTADO ASIGNACION, APROBACION O RECHAZADO):
              { path: 'solicitudes-mantenimientos-san-bas-av/listado-solicitudes-mantenimientos-san-bas-av', loadComponent: () => import('./pages/digei/gestion-ambiental/solicitudes-mantenimientos-san-bas-av/listado-solicitudes-mantenimientos-san-bas-av/listado-solicitudes-mantenimientos-san-bas-av.component').then(m => m.ListadoSolicitudesMantenimientosSaneamientosBasicosAvaladosComponent), title: 'Avales de mantenimientos de saneamiento básico | SICIM' },
              { path: 'solicitudes-mantenimientos-san-bas-av', redirectTo: 'solicitudes-mantenimientos-san-bas-av/listado-solicitudes-mantenimientos-san-bas-av', pathMatch: 'full' }
            ]
          },
          { path: 'geomatica-topografia', loadComponent: () => import('./pages/digei/geomatica-topografia/geomatica-topografia.component').then(m => m.GeomaticaTopografiaComponent), title: 'Geomática y topografía | SICIM' },
          {
            //INFRAESTRUCTURAS ES UN SUBMODULO DE FINCA RAIZ, TANTO EN CARPETAS COMO EN NAVEGACION.
            path: 'finca-raiz',
            children: [
              { path: '', loadComponent: () => import('./pages/digei/finca-raiz/finca-raiz.component').then(m => m.FincaRaizComponent), title: 'Finca Raíz | SICIM' },
              { path: 'infraestructuras/listado-infraestructuras', loadComponent: () => import('./pages/digei/finca-raiz/infraestructuras/listado-infraestructuras/listado-infraestructuras.component').then(m => m.ListadoInfraestructurasComponent), title: 'Infraestructuras | SICIM' },
              { path: 'terrenos/listado-terrenos', loadComponent: () => import('./pages/digei/finca-raiz/terrenos/listado-terrenos/listado-terrenos.component').then(m => m.ListadoTerrenosComponent), title: 'Terrenos | SICIM' },
              { path: 'comodatos/listado-comodatos', loadComponent: () => import('./pages/digei/finca-raiz/comodatos/listado-comodatos/listado-comodatos.component').then(m => m.ListadoComodatosComponent), title: 'Comodatos | SICIM' },
              { path: 'infraestructuras-arrendadas/listado-infraestructuras-arrendadas', loadComponent: () => import('./pages/digei/finca-raiz/infraestructuras-arrendadas/listado-infraestructuras-arrendadas/listado-infraestructuras-arrendadas.component').then(m => m.ListadoInfraestructurasArrendadasComponent), title: 'Arriendos | SICIM' },
              { path: 'deshboards-estadisticas', loadComponent: () => import('./pages/digei/finca-raiz/deshboards-estadisticas/deshboards-estadisticas.component').then(m => m.DeshboardsEstadisticasComponent), title: 'Dashboards y estadísticas | SICIM' },
              { path: 'infraestructuras/estadisticas-infraestructuras', redirectTo: 'deshboards-estadisticas', pathMatch: 'full' },
              { path: 'terrenos/estadisticas-terrenos', redirectTo: 'deshboards-estadisticas', pathMatch: 'full' },
              { path: 'infraestructuras', redirectTo: 'infraestructuras/listado-infraestructuras', pathMatch: 'full' },
              { path: 'terrenos', redirectTo: 'terrenos/listado-terrenos', pathMatch: 'full' },
              { path: 'comodatos', redirectTo: 'comodatos/listado-comodatos', pathMatch: 'full' },
              { path: 'infraestructuras-arrendadas', redirectTo: 'infraestructuras-arrendadas/listado-infraestructuras-arrendadas', pathMatch: 'full' }
            ]
          },
          //LAS DIRECCIONES ANTERIORES DE SOLICITUDES (COLGABAN DIRECTAMENTE DE DIGEI) LLEVAN A SU NUEVA UBICACION.
          { path: 'solicitudes-infraestructuras/listado-solicitudes-infraestructuras', redirectTo: 'construcciones-mantenimientos/solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', pathMatch: 'full' },
          { path: 'solicitudes-infraestructuras', redirectTo: 'construcciones-mantenimientos/solicitudes-construcciones-nuevas/listado-solicitudes-construcciones-nuevas', pathMatch: 'full' }
        ]
      },
      {
        path: 'dinco',
        children: [
          { path: '', loadComponent: () => import('./pages/dinco/dinco.component').then(m => m.DincoComponent), title: 'DINCO | SICIM' },
          {
            //CANINOS, MATERIALES TÉCNICOS Y MUNICIONES ESPECIALES SON SUBMÓDULOS DE GESTIÓN DE DESMINADO, TANTO EN CARPETAS COMO EN NAVEGACIÓN (MISMO ESQUEMA DE DIGEI).
            path: 'gestion-desminado',
            children: [
              { path: '', loadComponent: () => import('./pages/dinco/gestion-desminado/gestion-desminado.component').then(m => m.GestionDesminadoComponent), title: 'Gestión de desminado | SICIM' },
              { path: 'caninos/listado-caninos', loadComponent: () => import('./pages/dinco/gestion-desminado/caninos/listado-caninos/listado-caninos.component').then(m => m.ListadoCaninosComponent), title: 'Caninos | SICIM' },
              { path: 'materiales-tecnicos/listado-materiales-tecnicos', loadComponent: () => import('./pages/dinco/gestion-desminado/materiales-tecnicos/listado-materiales-tecnicos/listado-materiales-tecnicos.component').then(m => m.ListadoMaterialesTecnicosComponent), title: 'Materiales técnicos | SICIM' },
              { path: 'municiones-especiales/listado-municiones-especiales', loadComponent: () => import('./pages/dinco/gestion-desminado/municiones-especiales/listado-municiones-especiales/listado-municiones-especiales.component').then(m => m.ListadoMunicionesEspecialesComponent), title: 'Municiones especiales | SICIM' },
              { path: 'caninos', redirectTo: 'caninos/listado-caninos', pathMatch: 'full' },
              { path: 'materiales-tecnicos', redirectTo: 'materiales-tecnicos/listado-materiales-tecnicos', pathMatch: 'full' },
              { path: 'municiones-especiales', redirectTo: 'municiones-especiales/listado-municiones-especiales', pathMatch: 'full' }
            ]
          },
          {
            //EQUIPOS DE INGENIEROS: ÁREA DE DINCO CON SUS OPCIONES DENTRO (MISMO ESQUEMA DE GESTIÓN DE DESMINADO).
            path: 'equipos-ingenieros',
            children: [
              { path: '', loadComponent: () => import('./pages/dinco/equipos-ingenieros/equipos-ingenieros.component').then(m => m.EquiposIngenierosComponent), title: 'Equipos de ingenieros | SICIM' },
              { path: 'equipos-ingenieros/listado-equipos-ingenieros', loadComponent: () => import('./pages/dinco/equipos-ingenieros/equipos-ingenieros/listado-equipos-ingenieros/listado-equipos-ingenieros.component').then(m => m.ListadoEquiposIngenierosComponent), title: 'Equipos de ingenieros | SICIM' },
              { path: 'equipos-ingenieros', redirectTo: 'equipos-ingenieros/listado-equipos-ingenieros', pathMatch: 'full' },
              { path: 'clasific-subclasific-element-equip-ing', loadComponent: () => import('./pages/dinco/equipos-ingenieros/clasific-subclasific-element-equip-ing/clasific-subclasific-element-equip-ing.component').then(m => m.ClasificSubclasificElementEquipIngComponent), title: 'Clasificaciones, subclasificaciones y elementos de equipos de ingenieros | SICIM' },
              //MANTENIMIENTOS DE EQUIPOS DE INGENIEROS (MANTENIMIENTO E HISTORIAL; MISMO ESQUEMA DE MANTENIMIENTOS DE INFRAESTRUCTURAS, TODAVÍA SIN ROMBOS NI FONDO):
              {
                path: 'mantenimientos-equip-ing',
                children: [
                  { path: '', loadComponent: () => import('./pages/dinco/equipos-ingenieros/mantenimientos-equip-ing/mantenimientos-equip-ing.component').then(m => m.MantenimientosEquipIngComponent), title: 'Mantenimientos de equipos de ingenieros | SICIM' },
                  //FORMULARIO DE MANTENIMIENTO DE EQUIPO DE INGENIEROS (CREA Y, CON ?modo=modificar|eliminar&id=N DESDE EL LISTADO DEL HISTORIAL, MODIFICA Y ELIMINA):
                  { path: 'mantenimientos-equip-ing/add-upd-del-hist-mtto-equip-ing', loadComponent: () => import('./pages/dinco/equipos-ingenieros/mantenimientos-equip-ing/mantenimientos-equip-ing/add-upd-del-hist-mtto-equip-ing/add-upd-del-hist-mtto-equip-ing.component').then(m => m.AddUpdDelHistMttoEquipIngComponent), title: 'Mantenimiento de equipo de ingenieros | SICIM' },
                  { path: 'mantenimientos-equip-ing', redirectTo: 'mantenimientos-equip-ing/add-upd-del-hist-mtto-equip-ing', pathMatch: 'full' },
                  //HISTORIAL DE MANTENIMIENTOS DE EQUIPOS DE INGENIEROS:
                  { path: 'historial-mantenimientos-equip-ing/listado-hist-mttos-equip-ing', loadComponent: () => import('./pages/dinco/equipos-ingenieros/mantenimientos-equip-ing/historial-mantenimientos-equip-ing/listado-hist-mttos-equip-ing/listado-hist-mttos-equip-ing.component').then(m => m.ListadoHistMttosEquipIngComponent), title: 'Historial de mantenimientos de equipos de ingenieros | SICIM' },
                  { path: 'historial-mantenimientos-equip-ing', redirectTo: 'historial-mantenimientos-equip-ing/listado-hist-mttos-equip-ing', pathMatch: 'full' }
                ]
              }
            ]
          },
          {
            //EQUIPOS DE TRANSPORTE: ÁREA DE DINCO CON SUS OPCIONES DENTRO (MISMO ESQUEMA DE EQUIPOS DE INGENIEROS).
            path: 'equipos-transportes',
            children: [
              { path: '', loadComponent: () => import('./pages/dinco/equipos-transportes/equipos-transportes.component').then(m => m.EquiposTransportesComponent), title: 'Equipos de transporte | SICIM' },
              { path: 'historial-equip-transp-apoy-atenc-prev-emerg-desast/listado-hist-eq-tr-apoy-atenc-prev-emerg-desast', loadComponent: () => import('./pages/dinco/equipos-transportes/historial-equip-transp-apoy-atenc-prev-emerg-desast/listado-hist-eq-tr-apoy-atenc-prev-emerg-desast/listado-hist-eq-tr-apoy-atenc-prev-emerg-desast.component').then(m => m.ListadoHistEqTrApoyAtencPrevEmergDesastComponent), title: 'Historial de equipos de transporte de apoyo de atención y prevención de emergencias | SICIM' },
              { path: 'historial-equip-transp-apoy-atenc-prev-emerg-desast', redirectTo: 'historial-equip-transp-apoy-atenc-prev-emerg-desast/listado-hist-eq-tr-apoy-atenc-prev-emerg-desast', pathMatch: 'full' },
              { path: 'historial-equip-transp-apoy-obr-red-mitig-riesg-desast/listado-hist-eq-tr-apoy-obr-red-mit-rsg-desast', loadComponent: () => import('./pages/dinco/equipos-transportes/historial-equip-transp-apoy-obr-red-mitig-riesg-desast/listado-hist-eq-tr-apoy-obr-red-mit-rsg-desast/listado-hist-eq-tr-apoy-obr-red-mit-rsg-desast.component').then(m => m.ListadoHistEqTrApoyObrRedMitRsgDesastComponent), title: 'Historial de equipos de transporte de apoyo a obras, reducción y mitigación de gestión del riesgo | SICIM' },
              { path: 'historial-equip-transp-apoy-obr-red-mitig-riesg-desast', redirectTo: 'historial-equip-transp-apoy-obr-red-mitig-riesg-desast/listado-hist-eq-tr-apoy-obr-red-mit-rsg-desast', pathMatch: 'full' },
              { path: 'proyecciones-tecnicomecanicas-equip-transp/listado-proy-tecnicomec-equip-transp', loadComponent: () => import('./pages/dinco/equipos-transportes/proyecciones-tecnicomecanicas-equip-transp/listado-proy-tecnicomec-equip-transp/listado-proy-tecnicomec-equip-transp.component').then(m => m.ListadoProyTecnicomecEquipTranspComponent), title: 'Proyecciones de técnico-mecánicas de equipos de transporte | SICIM' },
              { path: 'proyecciones-tecnicomecanicas-equip-transp', redirectTo: 'proyecciones-tecnicomecanicas-equip-transp/listado-proy-tecnicomec-equip-transp', pathMatch: 'full' }
            ]
          }
        ]
      },
      { path: 'diesp', loadComponent: () => import('./pages/diesp/diesp.component').then(m => m.DiespComponent), title: 'DIESP | SICIM' },
      {
        path: 'dipli',
        children: [
          { path: '', loadComponent: () => import('./pages/dipli/dipli.component').then(m => m.DipliComponent), title: 'DIPLI | SICIM' },
          //ÁREAS DE DIPLI CON SUS OPCIONES DENTRO (MISMO ESQUEMA DE DINCO). LAS TABLAS HIJAS SE ABREN CON LOS BOTONES DEL LISTADO DE SU TABLA PADRE.
          {
            path: 'planes-anuales-adquisiciones',
            children: [
              { path: '', loadComponent: () => import('./pages/dipli/planes-anuales-adquisiciones/planes-anuales-adquisiciones.component').then(m => m.PlanesAnualesAdquisicionesComponent), title: 'Planes anuales de adquisiciones | SICIM' },
              { path: 'proyecciones-planes-anuales-adq-generales/listado-proy-pl-an-adq-generales', loadComponent: () => import('./pages/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-adq-generales/listado-proy-pl-an-adq-generales/listado-proy-pl-an-adq-generales.component').then(m => m.ListadoProyPlAnAdqGeneralesComponent), title: 'Proyecciones generales por vigencia | SICIM' },
              { path: 'proyecciones-planes-anuales-adq-generales', redirectTo: 'proyecciones-planes-anuales-adq-generales/listado-proy-pl-an-adq-generales', pathMatch: 'full' },
              { path: 'proyecciones-planes-anuales-arrendamientos/listado-proy-pl-an-arrendamientos', loadComponent: () => import('./pages/dipli/planes-anuales-adquisiciones/proyecciones-planes-anuales-arrendamientos/listado-proy-pl-an-arrendamientos/listado-proy-pl-an-arrendamientos.component').then(m => m.ListadoProyPlAnArrendamientosComponent), title: 'Proyecciones de arrendamientos | SICIM' },
              { path: 'proyecciones-planes-anuales-arrendamientos', redirectTo: 'proyecciones-planes-anuales-arrendamientos/listado-proy-pl-an-arrendamientos', pathMatch: 'full' }
            ]
          },
          {
            path: 'proyecciones-anuales-funcionamiento',
            children: [
              { path: '', loadComponent: () => import('./pages/dipli/proyecciones-anuales-funcionamiento/proyecciones-anuales-funcionamiento.component').then(m => m.ProyeccionesAnualesFuncionamientoComponent), title: 'Proyecciones anuales de funcionamiento | SICIM' },
              { path: 'historial-proyecciones-anuales-adq-papelerias/listado-hist-proy-an-adq-papelerias', loadComponent: () => import('./pages/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-papelerias/listado-hist-proy-an-adq-papelerias/listado-hist-proy-an-adq-papelerias.component').then(m => m.ListadoHistProyAnAdqPapeleriasComponent), title: 'Historial de proyecciones anuales de adquisiciones de papelerías | SICIM' },
              { path: 'historial-proyecciones-anuales-adq-papelerias', redirectTo: 'historial-proyecciones-anuales-adq-papelerias/listado-hist-proy-an-adq-papelerias', pathMatch: 'full' },
              { path: 'historial-proyecciones-anuales-adq-serv-public/listado-hist-proy-an-adq-serv-public', loadComponent: () => import('./pages/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-adq-serv-public/listado-hist-proy-an-adq-serv-public/listado-hist-proy-an-adq-serv-public.component').then(m => m.ListadoHistProyAnAdqServPublicComponent), title: 'Historial de proyecciones anuales de servicios públicos | SICIM' },
              { path: 'historial-proyecciones-anuales-adq-serv-public', redirectTo: 'historial-proyecciones-anuales-adq-serv-public/listado-hist-proy-an-adq-serv-public', pathMatch: 'full' },
              { path: 'historial-proyecciones-anuales-aseos-limp-infraest/listado-hist-proy-an-aseos-limp-infraest', loadComponent: () => import('./pages/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-aseos-limp-infraest/listado-hist-proy-an-aseos-limp-infraest/listado-hist-proy-an-aseos-limp-infraest.component').then(m => m.ListadoHistProyAnAseosLimpInfraestComponent), title: 'Historial de proyecciones anuales de aseos y limpiezas de infraestructuras | SICIM' },
              { path: 'historial-proyecciones-anuales-aseos-limp-infraest', redirectTo: 'historial-proyecciones-anuales-aseos-limp-infraest/listado-hist-proy-an-aseos-limp-infraest', pathMatch: 'full' },
              { path: 'historial-proyecciones-anuales-multas-y-sancionatorias/listado-hist-proy-an-multas-y-sanc', loadComponent: () => import('./pages/dipli/proyecciones-anuales-funcionamiento/historial-proyecciones-anuales-multas-y-sancionatorias/listado-hist-proy-an-multas-y-sanc/listado-hist-proy-an-multas-y-sanc.component').then(m => m.ListadoHistProyAnMultasYSancComponent), title: 'Historial de proyecciones anuales de multas y sancionatorias | SICIM' },
              { path: 'historial-proyecciones-anuales-multas-y-sancionatorias', redirectTo: 'historial-proyecciones-anuales-multas-y-sancionatorias/listado-hist-proy-an-multas-y-sanc', pathMatch: 'full' }
            ]
          },
          {
            path: 'seguros-soat',
            children: [
              { path: '', loadComponent: () => import('./pages/dipli/seguros-soat/seguros-soat.component').then(m => m.SegurosSoatComponent), title: 'Seguros y SOAT | SICIM' },
              { path: 'proyecciones-seguros-infraestructuras/listado-proy-seguros-infraestructuras', loadComponent: () => import('./pages/dipli/seguros-soat/proyecciones-seguros-infraestructuras/listado-proy-seguros-infraestructuras/listado-proy-seguros-infraestructuras.component').then(m => m.ListadoProySegurosInfraestructurasComponent), title: 'Proyecciones de seguros de infraestructuras | SICIM' },
              { path: 'proyecciones-seguros-infraestructuras', redirectTo: 'proyecciones-seguros-infraestructuras/listado-proy-seguros-infraestructuras', pathMatch: 'full' },
              { path: 'aseguramientos-equipos-ingenieros/listado-aseguramientos-equipos-ingenieros', loadComponent: () => import('./pages/dipli/seguros-soat/aseguramientos-equipos-ingenieros/listado-aseguramientos-equipos-ingenieros/listado-aseguramientos-equipos-ingenieros.component').then(m => m.ListadoAseguramientosEquiposIngenierosComponent), title: 'Aseguramientos de equipos de ingenieros | SICIM' },
              { path: 'aseguramientos-equipos-ingenieros', redirectTo: 'aseguramientos-equipos-ingenieros/listado-aseguramientos-equipos-ingenieros', pathMatch: 'full' },
              { path: 'aseguramientos-lineas-blancas/listado-aseguramientos-lineas-blancas', loadComponent: () => import('./pages/dipli/seguros-soat/aseguramientos-lineas-blancas/listado-aseguramientos-lineas-blancas/listado-aseguramientos-lineas-blancas.component').then(m => m.ListadoAseguramientosLineasBlancasComponent), title: 'Aseguramientos de equipos de línea blanca | SICIM' },
              { path: 'aseguramientos-lineas-blancas', redirectTo: 'aseguramientos-lineas-blancas/listado-aseguramientos-lineas-blancas', pathMatch: 'full' },
              { path: 'proyecciones-soats-lineas-blancas/listado-proy-soats-lineas-blancas', loadComponent: () => import('./pages/dipli/seguros-soat/proyecciones-soats-lineas-blancas/listado-proy-soats-lineas-blancas/listado-proy-soats-lineas-blancas.component').then(m => m.ListadoProySoatsLineasBlancasComponent), title: 'Proyecciones de SOAT de equipos de línea blanca | SICIM' },
              { path: 'proyecciones-soats-lineas-blancas', redirectTo: 'proyecciones-soats-lineas-blancas/listado-proy-soats-lineas-blancas', pathMatch: 'full' }
            ]
          },
          {
            //PISCINAS: ÁREA DE DIPLI CON SUS OPCIONES DENTRO (EL HISTORIAL DE QUÍMICOS SE ABRE DESDE EL LISTADO DE PISCINAS).
            path: 'piscinas',
            children: [
              { path: '', loadComponent: () => import('./pages/dipli/piscinas/piscinas.component').then(m => m.PiscinasComponent), title: 'Piscinas | SICIM' },
              { path: 'piscinas-infraestructuras/listado-piscinas-infraestructuras', loadComponent: () => import('./pages/dipli/piscinas/piscinas-infraestructuras/listado-piscinas-infraestructuras/listado-piscinas-infraestructuras.component').then(m => m.ListadoPiscinasInfraestructurasComponent), title: 'Piscinas de infraestructuras | SICIM' },
              { path: 'piscinas-infraestructuras', redirectTo: 'piscinas-infraestructuras/listado-piscinas-infraestructuras', pathMatch: 'full' }
            ]
          },
          //RUTA ANTERIOR DE PISCINAS (ANTES DE UBICARLA EN SU ÁREA): REDIRIGE A LA NUEVA.
          { path: 'piscinas-infraestructuras/listado-piscinas-infraestructuras', redirectTo: 'piscinas/piscinas-infraestructuras/listado-piscinas-infraestructuras', pathMatch: 'full' },
          { path: 'piscinas-infraestructuras', redirectTo: 'piscinas/piscinas-infraestructuras/listado-piscinas-infraestructuras', pathMatch: 'full' }
        ]
      },
      {
        path: 'panel-control',
        children: [
          { path: '', loadComponent: () => import('./pages/panel-control/panel-control.component').then(m => m.PanelControlComponent), title: 'Panel de control | SICIM' },
          { path: 'unidades-militares/listado-unidades-militares', loadComponent: () => import('./pages/panel-control/unidades-militares/listado-unidades-militares/listado-unidades-militares.component').then(m => m.ListadoUnidadesMilitaresComponent), title: 'Unidades militares | SICIM' },
          { path: 'lineas-mandos-unidades-militares/listado-lineas-mandos-unidades-militares', loadComponent: () => import('./pages/panel-control/lineas-mandos-unidades-militares/listado-lineas-mandos-unidades-militares/listado-lineas-mandos-unidades-militares.component').then(m => m.ListadoLineasMandosUnidadesMilitaresComponent), title: 'Líneas de mando de unidades militares | SICIM' },
          { path: 'sociedades-unidades-centralizadoras/listado-sociedades-unidades-centralizadoras', loadComponent: () => import('./pages/panel-control/sociedades-unidades-centralizadoras/listado-sociedades-unidades-centralizadoras/listado-sociedades-unidades-centralizadoras.component').then(m => m.ListadoSociedadesUnidadesCentralizadorasComponent), title: 'Sociedades de unidades centralizadoras | SICIM' },
          { path: 'unidades-militares-realiz-mttos/listado-unidades-militares-realiz-mttos', loadComponent: () => import('./pages/panel-control/unidades-militares-realiz-mttos/listado-unidades-militares-realiz-mttos/listado-unidades-militares-realiz-mttos.component').then(m => m.ListadoUnidadesMilitaresRealizMttosComponent), title: 'Unidades militares realizadoras de mantenimientos | SICIM' },
          { path: 'oficinas/listado-oficinas', loadComponent: () => import('./pages/panel-control/oficinas/listado-oficinas/listado-oficinas.component').then(m => m.ListadoOficinasComponent), title: 'Oficinas | SICIM' },
          { path: 'responsables/listado-responsables', loadComponent: () => import('./pages/panel-control/responsables/listado-responsables/listado-responsables.component').then(m => m.ListadoResponsablesComponent), title: 'Responsables | SICIM' },
          { path: 'proveedores-productos-servicios/listado-proveedores-productos-servicios', loadComponent: () => import('./pages/panel-control/proveedores-productos-servicios/listado-proveedores-productos-servicios/listado-proveedores-productos-servicios.component').then(m => m.ListadoProveedoresProductosServiciosComponent), title: 'Proveedores de productos y/o servicios | SICIM' },
          { path: 'historial-proveedores-productos-servicios/listado-historial-proveedores-productos-servicios', loadComponent: () => import('./pages/panel-control/historial-proveedores-productos-servicios/listado-historial-proveedores-productos-servicios/listado-historial-proveedores-productos-servicios.component').then(m => m.ListadoHistorialProveedoresProductosServiciosComponent), title: 'Historial de proveedores de productos y/o servicios | SICIM' },
          { path: 'parametros-sistema', loadComponent: () => import('./pages/panel-control/parametros-sistema/parametros-sistema.component').then(m => m.ParametrosSistemaComponent), title: 'Parámetros del sistema | SICIM' },
          { path: 'historial-integrantes-documentos/listado-historial-integrantes-documentos', loadComponent: () => import('./pages/panel-control/historial-integrantes-documentos/listado-historial-integrantes-documentos/listado-historial-integrantes-documentos.component').then(m => m.ListadoHistorialIntegrantesDocumentosComponent), title: 'Historial de integrantes de documentos | SICIM' },
          { path: 'quimicos-piscinas/listado-quimicos-piscinas', loadComponent: () => import('./pages/panel-control/quimicos-piscinas/listado-quimicos-piscinas/listado-quimicos-piscinas.component').then(m => m.ListadoQuimicosPiscinasComponent), title: 'Químicos de piscinas | SICIM' },
          { path: 'razas-caninos/listado-razas-caninos', loadComponent: () => import('./pages/panel-control/razas-caninos/listado-razas-caninos/listado-razas-caninos.component').then(m => m.ListadoRazasCaninosComponent), title: 'Razas de caninos | SICIM' },
          { path: 'mi-perfil', loadComponent: () => import('./pages/panel-control/mi-perfil/mi-perfil.component').then(m => m.MiPerfilComponent), title: 'Mi perfil | SICIM' },
          { path: 'usuarios/listado-usuarios', loadComponent: () => import('./pages/panel-control/usuarios/listado-usuarios/listado-usuarios.component').then(m => m.ListadoUsuariosComponent), title: 'Usuarios | SICIM' },
          { path: 'unidades-militares', redirectTo: 'unidades-militares/listado-unidades-militares', pathMatch: 'full' },
          { path: 'lineas-mandos-unidades-militares', redirectTo: 'lineas-mandos-unidades-militares/listado-lineas-mandos-unidades-militares', pathMatch: 'full' },
          { path: 'sociedades-unidades-centralizadoras', redirectTo: 'sociedades-unidades-centralizadoras/listado-sociedades-unidades-centralizadoras', pathMatch: 'full' },
          { path: 'unidades-militares-realiz-mttos', redirectTo: 'unidades-militares-realiz-mttos/listado-unidades-militares-realiz-mttos', pathMatch: 'full' },
          { path: 'oficinas', redirectTo: 'oficinas/listado-oficinas', pathMatch: 'full' },
          { path: 'responsables', redirectTo: 'responsables/listado-responsables', pathMatch: 'full' },
          { path: 'proveedores-productos-servicios', redirectTo: 'proveedores-productos-servicios/listado-proveedores-productos-servicios', pathMatch: 'full' },
          { path: 'historial-proveedores-productos-servicios', redirectTo: 'historial-proveedores-productos-servicios/listado-historial-proveedores-productos-servicios', pathMatch: 'full' },
          { path: 'historial-integrantes-documentos', redirectTo: 'historial-integrantes-documentos/listado-historial-integrantes-documentos', pathMatch: 'full' },
          { path: 'quimicos-piscinas', redirectTo: 'quimicos-piscinas/listado-quimicos-piscinas', pathMatch: 'full' },
          { path: 'razas-caninos', redirectTo: 'razas-caninos/listado-razas-caninos', pathMatch: 'full' },
          { path: 'usuarios', redirectTo: 'usuarios/listado-usuarios', pathMatch: 'full' }
        ]
      }
    ]
  },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent), title: 'Página no encontrada | SICIM' }
];
