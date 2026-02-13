/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/applications/route";
exports.ids = ["app/api/applications/route"];
exports.modules = {

/***/ "@prisma/client":
/*!*********************************!*\
  !*** external "@prisma/client" ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = require("@prisma/client");

/***/ }),

/***/ "bcrypt":
/*!*************************!*\
  !*** external "bcrypt" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("bcrypt");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fapplications%2Froute&page=%2Fapi%2Fapplications%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fapplications%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fapplications%2Froute&page=%2Fapi%2Fapplications%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fapplications%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Job_Ecosystem_app_api_applications_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/applications/route.ts */ \"(rsc)/./app/api/applications/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/applications/route\",\n        pathname: \"/api/applications\",\n        filename: \"route\",\n        bundlePath: \"app/api/applications/route\"\n    },\n    resolvedPagePath: \"D:\\\\Job Ecosystem\\\\app\\\\api\\\\applications\\\\route.ts\",\n    nextConfigOutput,\n    userland: D_Job_Ecosystem_app_api_applications_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZhcHBsaWNhdGlvbnMlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmFwcGxpY2F0aW9ucyUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmFwcGxpY2F0aW9ucyUyRnJvdXRlLnRzJmFwcERpcj1EJTNBJTVDSm9iJTIwRWNvc3lzdGVtJTVDYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj1EJTNBJTVDSm9iJTIwRWNvc3lzdGVtJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUErRjtBQUN2QztBQUNxQjtBQUNHO0FBQ2hGO0FBQ0E7QUFDQTtBQUNBLHdCQUF3Qix5R0FBbUI7QUFDM0M7QUFDQSxjQUFjLGtFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsc0RBQXNEO0FBQzlEO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQzBGOztBQUUxRiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCJEOlxcXFxKb2IgRWNvc3lzdGVtXFxcXGFwcFxcXFxhcGlcXFxcYXBwbGljYXRpb25zXFxcXHJvdXRlLnRzXCI7XG4vLyBXZSBpbmplY3QgdGhlIG5leHRDb25maWdPdXRwdXQgaGVyZSBzbyB0aGF0IHdlIGNhbiB1c2UgdGhlbSBpbiB0aGUgcm91dGVcbi8vIG1vZHVsZS5cbmNvbnN0IG5leHRDb25maWdPdXRwdXQgPSBcIlwiXG5jb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBBcHBSb3V0ZVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5BUFBfUk9VVEUsXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9hcHBsaWNhdGlvbnMvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9hcHBsaWNhdGlvbnNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2FwcGxpY2F0aW9ucy9yb3V0ZVwiXG4gICAgfSxcbiAgICByZXNvbHZlZFBhZ2VQYXRoOiBcIkQ6XFxcXEpvYiBFY29zeXN0ZW1cXFxcYXBwXFxcXGFwaVxcXFxhcHBsaWNhdGlvbnNcXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICB3b3JrQXN5bmNTdG9yYWdlLFxuICAgICAgICB3b3JrVW5pdEFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fapplications%2Froute&page=%2Fapi%2Fapplications%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fapplications%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(rsc)/./app/api/applications/route.ts":
/*!***************************************!*\
  !*** ./app/api/applications/route.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _lib_validation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/validation */ \"(rsc)/./lib/validation.ts\");\n/* harmony import */ var _lib_services_applicationService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/services/applicationService */ \"(rsc)/./lib/services/applicationService.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n\n\n\n\nasync function POST(request) {\n    const user = await (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.getCurrentUser)();\n    if (!user) {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: 'Unauthorized'\n        }, {\n            status: 401\n        });\n    }\n    const json = await request.json();\n    const parsed = _lib_validation__WEBPACK_IMPORTED_MODULE_1__.applicationSchema.parse(json);\n    const app = await (0,_lib_services_applicationService__WEBPACK_IMPORTED_MODULE_2__.updateApplicationStatus)(user.id, parsed.jobId, parsed.status);\n    const stats = await (0,_lib_services_applicationService__WEBPACK_IMPORTED_MODULE_2__.getStats)(user.id);\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        application: app,\n        stats\n    });\n}\nasync function GET() {\n    const user = await (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.getCurrentUser)();\n    if (!user) {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: 'Unauthorized'\n        }, {\n            status: 401\n        });\n    }\n    const stats = await (0,_lib_services_applicationService__WEBPACK_IMPORTED_MODULE_2__.getStats)(user.id);\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        stats\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2FwcGxpY2F0aW9ucy9yb3V0ZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBMEM7QUFDVTtBQUNpQztBQUMxQztBQUVwQyxlQUFlSyxLQUFLQyxPQUFnQjtJQUN6QyxNQUFNQyxPQUFPLE1BQU1ILHlEQUFjQTtJQUNqQyxJQUFJLENBQUNHLE1BQU07UUFDVCxPQUFPUCxxREFBWUEsQ0FBQ1EsSUFBSSxDQUFDO1lBQUVDLE9BQU87UUFBZSxHQUFHO1lBQUVDLFFBQVE7UUFBSTtJQUNwRTtJQUVBLE1BQU1GLE9BQU8sTUFBTUYsUUFBUUUsSUFBSTtJQUMvQixNQUFNRyxTQUFTViw4REFBaUJBLENBQUNXLEtBQUssQ0FBQ0o7SUFFdkMsTUFBTUssTUFBTSxNQUFNWCx5RkFBdUJBLENBQUNLLEtBQUtPLEVBQUUsRUFBRUgsT0FBT0ksS0FBSyxFQUFFSixPQUFPRCxNQUFNO0lBQzlFLE1BQU1NLFFBQVEsTUFBTWIsMEVBQVFBLENBQUNJLEtBQUtPLEVBQUU7SUFFcEMsT0FBT2QscURBQVlBLENBQUNRLElBQUksQ0FBQztRQUFFUyxhQUFhSjtRQUFLRztJQUFNO0FBQ3JEO0FBRU8sZUFBZUU7SUFDcEIsTUFBTVgsT0FBTyxNQUFNSCx5REFBY0E7SUFDakMsSUFBSSxDQUFDRyxNQUFNO1FBQ1QsT0FBT1AscURBQVlBLENBQUNRLElBQUksQ0FBQztZQUFFQyxPQUFPO1FBQWUsR0FBRztZQUFFQyxRQUFRO1FBQUk7SUFDcEU7SUFFQSxNQUFNTSxRQUFRLE1BQU1iLDBFQUFRQSxDQUFDSSxLQUFLTyxFQUFFO0lBQ3BDLE9BQU9kLHFEQUFZQSxDQUFDUSxJQUFJLENBQUM7UUFBRVE7SUFBTTtBQUNuQyIsInNvdXJjZXMiOlsiRDpcXEpvYiBFY29zeXN0ZW1cXGFwcFxcYXBpXFxhcHBsaWNhdGlvbnNcXHJvdXRlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJ1xyXG5pbXBvcnQgeyBhcHBsaWNhdGlvblNjaGVtYSB9IGZyb20gJ0AvbGliL3ZhbGlkYXRpb24nXHJcbmltcG9ydCB7IHVwZGF0ZUFwcGxpY2F0aW9uU3RhdHVzLCBnZXRTdGF0cyB9IGZyb20gJ0AvbGliL3NlcnZpY2VzL2FwcGxpY2F0aW9uU2VydmljZSdcclxuaW1wb3J0IHsgZ2V0Q3VycmVudFVzZXIgfSBmcm9tICdAL2xpYi9hdXRoJ1xyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIFBPU1QocmVxdWVzdDogUmVxdWVzdCkge1xyXG4gIGNvbnN0IHVzZXIgPSBhd2FpdCBnZXRDdXJyZW50VXNlcigpXHJcbiAgaWYgKCF1c2VyKSB7XHJcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ1VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxyXG4gIH1cclxuXHJcbiAgY29uc3QganNvbiA9IGF3YWl0IHJlcXVlc3QuanNvbigpXHJcbiAgY29uc3QgcGFyc2VkID0gYXBwbGljYXRpb25TY2hlbWEucGFyc2UoanNvbilcclxuXHJcbiAgY29uc3QgYXBwID0gYXdhaXQgdXBkYXRlQXBwbGljYXRpb25TdGF0dXModXNlci5pZCwgcGFyc2VkLmpvYklkLCBwYXJzZWQuc3RhdHVzKVxyXG4gIGNvbnN0IHN0YXRzID0gYXdhaXQgZ2V0U3RhdHModXNlci5pZClcclxuXHJcbiAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgYXBwbGljYXRpb246IGFwcCwgc3RhdHMgfSlcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIEdFVCgpIHtcclxuICBjb25zdCB1c2VyID0gYXdhaXQgZ2V0Q3VycmVudFVzZXIoKVxyXG4gIGlmICghdXNlcikge1xyXG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdVbmF1dGhvcml6ZWQnIH0sIHsgc3RhdHVzOiA0MDEgfSlcclxuICB9XHJcblxyXG4gIGNvbnN0IHN0YXRzID0gYXdhaXQgZ2V0U3RhdHModXNlci5pZClcclxuICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBzdGF0cyB9KVxyXG59XHJcblxyXG4iXSwibmFtZXMiOlsiTmV4dFJlc3BvbnNlIiwiYXBwbGljYXRpb25TY2hlbWEiLCJ1cGRhdGVBcHBsaWNhdGlvblN0YXR1cyIsImdldFN0YXRzIiwiZ2V0Q3VycmVudFVzZXIiLCJQT1NUIiwicmVxdWVzdCIsInVzZXIiLCJqc29uIiwiZXJyb3IiLCJzdGF0dXMiLCJwYXJzZWQiLCJwYXJzZSIsImFwcCIsImlkIiwiam9iSWQiLCJzdGF0cyIsImFwcGxpY2F0aW9uIiwiR0VUIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./app/api/applications/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getCurrentUser: () => (/* binding */ getCurrentUser),\n/* harmony export */   hashPassword: () => (/* binding */ hashPassword),\n/* harmony export */   signJwt: () => (/* binding */ signJwt),\n/* harmony export */   verifyJwt: () => (/* binding */ verifyJwt),\n/* harmony export */   verifyPassword: () => (/* binding */ verifyPassword)\n/* harmony export */ });\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jsonwebtoken */ \"(rsc)/./node_modules/jsonwebtoken/index.js\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bcrypt */ \"bcrypt\");\n/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(bcrypt__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_headers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/headers */ \"(rsc)/./node_modules/next/dist/api/headers.js\");\n/* harmony import */ var _prisma__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./prisma */ \"(rsc)/./lib/prisma.ts\");\n\n\n\n\nconst JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';\nconst JWT_EXPIRES_IN = '7d';\nasync function hashPassword(password) {\n    const saltRounds = 10;\n    return bcrypt__WEBPACK_IMPORTED_MODULE_1___default().hash(password, saltRounds);\n}\nasync function verifyPassword(password, hash) {\n    return bcrypt__WEBPACK_IMPORTED_MODULE_1___default().compare(password, hash);\n}\nfunction signJwt(payload) {\n    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().sign({\n        ...payload,\n        role: payload.role || 'student'\n    }, JWT_SECRET, {\n        expiresIn: JWT_EXPIRES_IN\n    });\n}\nfunction verifyJwt(token) {\n    try {\n        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().verify(token, JWT_SECRET);\n    } catch  {\n        return null;\n    }\n}\nasync function getCurrentUser() {\n    const cookieStore = await (0,next_headers__WEBPACK_IMPORTED_MODULE_2__.cookies)();\n    const token = cookieStore.get('jobe_token')?.value;\n    if (!token) return null;\n    const payload = verifyJwt(token);\n    if (!payload) return null;\n    const user = await _prisma__WEBPACK_IMPORTED_MODULE_3__.prisma.user.findUnique({\n        where: {\n            id: payload.userId\n        }\n    });\n    if (!user) return null;\n    return user;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUE4QjtBQUNIO0FBQ1c7QUFDTDtBQUVqQyxNQUFNSSxhQUFhQyxRQUFRQyxHQUFHLENBQUNGLFVBQVUsSUFBSTtBQUM3QyxNQUFNRyxpQkFBaUI7QUFRaEIsZUFBZUMsYUFBYUMsUUFBZ0I7SUFDakQsTUFBTUMsYUFBYTtJQUNuQixPQUFPVCxrREFBVyxDQUFDUSxVQUFVQztBQUMvQjtBQUVPLGVBQWVFLGVBQWVILFFBQWdCLEVBQUVFLElBQVk7SUFDakUsT0FBT1YscURBQWMsQ0FBQ1EsVUFBVUU7QUFDbEM7QUFFTyxTQUFTRyxRQUFRQyxPQUFtQjtJQUN6QyxPQUFPZix3REFBUSxDQUNiO1FBQUUsR0FBR2UsT0FBTztRQUFFRSxNQUFNRixRQUFRRSxJQUFJLElBQUk7SUFBVSxHQUM5Q2IsWUFDQTtRQUFFYyxXQUFXWDtJQUFlO0FBRWhDO0FBRU8sU0FBU1ksVUFBVUMsS0FBYTtJQUNyQyxJQUFJO1FBQ0YsT0FBT3BCLDBEQUFVLENBQUNvQixPQUFPaEI7SUFDM0IsRUFBRSxPQUFNO1FBQ04sT0FBTztJQUNUO0FBQ0Y7QUFFTyxlQUFla0I7SUFDcEIsTUFBTUMsY0FBYyxNQUFNckIscURBQU9BO0lBQ2pDLE1BQU1rQixRQUFRRyxZQUFZQyxHQUFHLENBQUMsZUFBZUM7SUFDN0MsSUFBSSxDQUFDTCxPQUFPLE9BQU87SUFFbkIsTUFBTUwsVUFBVUksVUFBVUM7SUFDMUIsSUFBSSxDQUFDTCxTQUFTLE9BQU87SUFFckIsTUFBTVcsT0FBTyxNQUFNdkIsMkNBQU1BLENBQUN1QixJQUFJLENBQUNDLFVBQVUsQ0FBQztRQUFFQyxPQUFPO1lBQUVDLElBQUlkLFFBQVFlLE1BQU07UUFBQztJQUFFO0lBQzFFLElBQUksQ0FBQ0osTUFBTSxPQUFPO0lBQ2xCLE9BQU9BO0FBQ1QiLCJzb3VyY2VzIjpbIkQ6XFxKb2IgRWNvc3lzdGVtXFxsaWJcXGF1dGgudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGp3dCBmcm9tICdqc29ud2VidG9rZW4nXHJcbmltcG9ydCBiY3J5cHQgZnJvbSAnYmNyeXB0J1xyXG5pbXBvcnQgeyBjb29raWVzIH0gZnJvbSAnbmV4dC9oZWFkZXJzJ1xyXG5pbXBvcnQgeyBwcmlzbWEgfSBmcm9tICcuL3ByaXNtYSdcclxuXHJcbmNvbnN0IEpXVF9TRUNSRVQgPSBwcm9jZXNzLmVudi5KV1RfU0VDUkVUIHx8ICdkZXYtc2VjcmV0LWNoYW5nZS1tZSdcclxuY29uc3QgSldUX0VYUElSRVNfSU4gPSAnN2QnXHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIEp3dFBheWxvYWQge1xyXG4gIHVzZXJJZDogc3RyaW5nXHJcbiAgZW1haWw6IHN0cmluZ1xyXG4gIHJvbGU6IHN0cmluZ1xyXG59XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaGFzaFBhc3N3b3JkKHBhc3N3b3JkOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZz4ge1xyXG4gIGNvbnN0IHNhbHRSb3VuZHMgPSAxMFxyXG4gIHJldHVybiBiY3J5cHQuaGFzaChwYXNzd29yZCwgc2FsdFJvdW5kcylcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHZlcmlmeVBhc3N3b3JkKHBhc3N3b3JkOiBzdHJpbmcsIGhhc2g6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4ge1xyXG4gIHJldHVybiBiY3J5cHQuY29tcGFyZShwYXNzd29yZCwgaGFzaClcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIHNpZ25Kd3QocGF5bG9hZDogSnd0UGF5bG9hZCk6IHN0cmluZyB7XHJcbiAgcmV0dXJuIGp3dC5zaWduKFxyXG4gICAgeyAuLi5wYXlsb2FkLCByb2xlOiBwYXlsb2FkLnJvbGUgfHwgJ3N0dWRlbnQnIH0sXHJcbiAgICBKV1RfU0VDUkVULFxyXG4gICAgeyBleHBpcmVzSW46IEpXVF9FWFBJUkVTX0lOIH1cclxuICApXHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB2ZXJpZnlKd3QodG9rZW46IHN0cmluZyk6IEp3dFBheWxvYWQgfCBudWxsIHtcclxuICB0cnkge1xyXG4gICAgcmV0dXJuIGp3dC52ZXJpZnkodG9rZW4sIEpXVF9TRUNSRVQpIGFzIEp3dFBheWxvYWRcclxuICB9IGNhdGNoIHtcclxuICAgIHJldHVybiBudWxsXHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2V0Q3VycmVudFVzZXIoKSB7XHJcbiAgY29uc3QgY29va2llU3RvcmUgPSBhd2FpdCBjb29raWVzKClcclxuICBjb25zdCB0b2tlbiA9IGNvb2tpZVN0b3JlLmdldCgnam9iZV90b2tlbicpPy52YWx1ZVxyXG4gIGlmICghdG9rZW4pIHJldHVybiBudWxsXHJcblxyXG4gIGNvbnN0IHBheWxvYWQgPSB2ZXJpZnlKd3QodG9rZW4pXHJcbiAgaWYgKCFwYXlsb2FkKSByZXR1cm4gbnVsbFxyXG5cclxuICBjb25zdCB1c2VyID0gYXdhaXQgcHJpc21hLnVzZXIuZmluZFVuaXF1ZSh7IHdoZXJlOiB7IGlkOiBwYXlsb2FkLnVzZXJJZCB9IH0pXHJcbiAgaWYgKCF1c2VyKSByZXR1cm4gbnVsbFxyXG4gIHJldHVybiB1c2VyXHJcbn1cclxuXHJcbiJdLCJuYW1lcyI6WyJqd3QiLCJiY3J5cHQiLCJjb29raWVzIiwicHJpc21hIiwiSldUX1NFQ1JFVCIsInByb2Nlc3MiLCJlbnYiLCJKV1RfRVhQSVJFU19JTiIsImhhc2hQYXNzd29yZCIsInBhc3N3b3JkIiwic2FsdFJvdW5kcyIsImhhc2giLCJ2ZXJpZnlQYXNzd29yZCIsImNvbXBhcmUiLCJzaWduSnd0IiwicGF5bG9hZCIsInNpZ24iLCJyb2xlIiwiZXhwaXJlc0luIiwidmVyaWZ5Snd0IiwidG9rZW4iLCJ2ZXJpZnkiLCJnZXRDdXJyZW50VXNlciIsImNvb2tpZVN0b3JlIiwiZ2V0IiwidmFsdWUiLCJ1c2VyIiwiZmluZFVuaXF1ZSIsIndoZXJlIiwiaWQiLCJ1c2VySWQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/prisma.ts":
/*!***********************!*\
  !*** ./lib/prisma.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   prisma: () => (/* binding */ prisma)\n/* harmony export */ });\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @prisma/client */ \"@prisma/client\");\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);\n\nconst prisma = global.prisma ?? new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient({\n    log: [\n        'error',\n        'warn'\n    ]\n});\nif (true) {\n    global.prisma = prisma;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvcHJpc21hLnRzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUE2QztBQU90QyxNQUFNQyxTQUNYQyxPQUFPRCxNQUFNLElBQ2IsSUFBSUQsd0RBQVlBLENBQUM7SUFDZkcsS0FBSztRQUFDO1FBQVM7S0FBTztBQUN4QixHQUFFO0FBRUosSUFBSUMsSUFBcUMsRUFBRTtJQUN6Q0YsT0FBT0QsTUFBTSxHQUFHQTtBQUNsQiIsInNvdXJjZXMiOlsiRDpcXEpvYiBFY29zeXN0ZW1cXGxpYlxccHJpc21hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFByaXNtYUNsaWVudCB9IGZyb20gJ0BwcmlzbWEvY2xpZW50J1xyXG5cclxuZGVjbGFyZSBnbG9iYWwge1xyXG4gIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby12YXJcclxuICB2YXIgcHJpc21hOiBQcmlzbWFDbGllbnQgfCB1bmRlZmluZWRcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IHByaXNtYSA9XHJcbiAgZ2xvYmFsLnByaXNtYSA/P1xyXG4gIG5ldyBQcmlzbWFDbGllbnQoe1xyXG4gICAgbG9nOiBbJ2Vycm9yJywgJ3dhcm4nXSxcclxuICB9KVxyXG5cclxuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIHtcclxuICBnbG9iYWwucHJpc21hID0gcHJpc21hXHJcbn1cclxuXHJcbiJdLCJuYW1lcyI6WyJQcmlzbWFDbGllbnQiLCJwcmlzbWEiLCJnbG9iYWwiLCJsb2ciLCJwcm9jZXNzIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/prisma.ts\n");

/***/ }),

/***/ "(rsc)/./lib/services/applicationService.ts":
/*!********************************************!*\
  !*** ./lib/services/applicationService.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getStats: () => (/* binding */ getStats),\n/* harmony export */   updateApplicationStatus: () => (/* binding */ updateApplicationStatus)\n/* harmony export */ });\n/* harmony import */ var _prisma__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../prisma */ \"(rsc)/./lib/prisma.ts\");\n\nasync function updateApplicationStatus(userId, jobId, status) {\n    const appliedDate = status === 'applied' || status === 'rejected' || status === 'selected' ? new Date() : null;\n    const app = await _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.upsert({\n        where: {\n            userId_jobId: {\n                userId,\n                jobId\n            }\n        },\n        update: {\n            status,\n            ...appliedDate && {\n                appliedDate\n            }\n        },\n        create: {\n            userId,\n            jobId,\n            status,\n            ...appliedDate && {\n                appliedDate\n            }\n        }\n    });\n    return app;\n}\nasync function getStats(userId) {\n    const [saved, applied, rejected, selected, archived] = await Promise.all([\n        _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.count({\n            where: {\n                userId,\n                status: 'saved'\n            }\n        }),\n        _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.count({\n            where: {\n                userId,\n                status: 'applied'\n            }\n        }),\n        _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.count({\n            where: {\n                userId,\n                status: 'rejected'\n            }\n        }),\n        _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.count({\n            where: {\n                userId,\n                status: 'selected'\n            }\n        }),\n        _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.application.count({\n            where: {\n                userId,\n                status: 'archived'\n            }\n        })\n    ]);\n    return {\n        saved,\n        applied,\n        rejected,\n        selected,\n        archived\n    };\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvc2VydmljZXMvYXBwbGljYXRpb25TZXJ2aWNlLnRzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFrQztBQUUzQixlQUFlQyx3QkFDcEJDLE1BQWMsRUFDZEMsS0FBYSxFQUNiQyxNQUFjO0lBRWQsTUFBTUMsY0FBY0QsV0FBVyxhQUFhQSxXQUFXLGNBQWNBLFdBQVcsYUFBYSxJQUFJRSxTQUFTO0lBQzFHLE1BQU1DLE1BQU0sTUFBTVAsMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ0MsTUFBTSxDQUFDO1FBQzFDQyxPQUFPO1lBQ0xDLGNBQWM7Z0JBQUVUO2dCQUFRQztZQUFNO1FBQ2hDO1FBQ0FTLFFBQVE7WUFDTlI7WUFDQSxHQUFJQyxlQUFlO2dCQUFFQTtZQUFZLENBQUM7UUFDcEM7UUFDQVEsUUFBUTtZQUNOWDtZQUNBQztZQUNBQztZQUNBLEdBQUlDLGVBQWU7Z0JBQUVBO1lBQVksQ0FBQztRQUNwQztJQUNGO0lBRUEsT0FBT0U7QUFDVDtBQUVPLGVBQWVPLFNBQVNaLE1BQWM7SUFDM0MsTUFBTSxDQUFDYSxPQUFPQyxTQUFTQyxVQUFVQyxVQUFVQyxTQUFTLEdBQUcsTUFBTUMsUUFBUUMsR0FBRyxDQUFDO1FBQ3ZFckIsMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ2MsS0FBSyxDQUFDO1lBQUVaLE9BQU87Z0JBQUVSO2dCQUFRRSxRQUFRO1lBQVE7UUFBRTtRQUM5REosMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ2MsS0FBSyxDQUFDO1lBQUVaLE9BQU87Z0JBQUVSO2dCQUFRRSxRQUFRO1lBQVU7UUFBRTtRQUNoRUosMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ2MsS0FBSyxDQUFDO1lBQUVaLE9BQU87Z0JBQUVSO2dCQUFRRSxRQUFRO1lBQVc7UUFBRTtRQUNqRUosMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ2MsS0FBSyxDQUFDO1lBQUVaLE9BQU87Z0JBQUVSO2dCQUFRRSxRQUFRO1lBQVc7UUFBRTtRQUNqRUosMkNBQU1BLENBQUNRLFdBQVcsQ0FBQ2MsS0FBSyxDQUFDO1lBQUVaLE9BQU87Z0JBQUVSO2dCQUFRRSxRQUFRO1lBQVc7UUFBRTtLQUNsRTtJQUNELE9BQU87UUFBRVc7UUFBT0M7UUFBU0M7UUFBVUM7UUFBVUM7SUFBUztBQUN4RCIsInNvdXJjZXMiOlsiRDpcXEpvYiBFY29zeXN0ZW1cXGxpYlxcc2VydmljZXNcXGFwcGxpY2F0aW9uU2VydmljZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBwcmlzbWEgfSBmcm9tICcuLi9wcmlzbWEnXHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlQXBwbGljYXRpb25TdGF0dXMoXHJcbiAgdXNlcklkOiBzdHJpbmcsXHJcbiAgam9iSWQ6IHN0cmluZyxcclxuICBzdGF0dXM6IHN0cmluZyxcclxuKSB7XHJcbiAgY29uc3QgYXBwbGllZERhdGUgPSBzdGF0dXMgPT09ICdhcHBsaWVkJyB8fCBzdGF0dXMgPT09ICdyZWplY3RlZCcgfHwgc3RhdHVzID09PSAnc2VsZWN0ZWQnID8gbmV3IERhdGUoKSA6IG51bGxcclxuICBjb25zdCBhcHAgPSBhd2FpdCBwcmlzbWEuYXBwbGljYXRpb24udXBzZXJ0KHtcclxuICAgIHdoZXJlOiB7XHJcbiAgICAgIHVzZXJJZF9qb2JJZDogeyB1c2VySWQsIGpvYklkIH0sXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlOiB7XHJcbiAgICAgIHN0YXR1cyxcclxuICAgICAgLi4uKGFwcGxpZWREYXRlICYmIHsgYXBwbGllZERhdGUgfSksXHJcbiAgICB9LFxyXG4gICAgY3JlYXRlOiB7XHJcbiAgICAgIHVzZXJJZCxcclxuICAgICAgam9iSWQsXHJcbiAgICAgIHN0YXR1cyxcclxuICAgICAgLi4uKGFwcGxpZWREYXRlICYmIHsgYXBwbGllZERhdGUgfSksXHJcbiAgICB9LFxyXG4gIH0pXHJcblxyXG4gIHJldHVybiBhcHBcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFN0YXRzKHVzZXJJZDogc3RyaW5nKSB7XHJcbiAgY29uc3QgW3NhdmVkLCBhcHBsaWVkLCByZWplY3RlZCwgc2VsZWN0ZWQsIGFyY2hpdmVkXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgIHByaXNtYS5hcHBsaWNhdGlvbi5jb3VudCh7IHdoZXJlOiB7IHVzZXJJZCwgc3RhdHVzOiAnc2F2ZWQnIH0gfSksXHJcbiAgICBwcmlzbWEuYXBwbGljYXRpb24uY291bnQoeyB3aGVyZTogeyB1c2VySWQsIHN0YXR1czogJ2FwcGxpZWQnIH0gfSksXHJcbiAgICBwcmlzbWEuYXBwbGljYXRpb24uY291bnQoeyB3aGVyZTogeyB1c2VySWQsIHN0YXR1czogJ3JlamVjdGVkJyB9IH0pLFxyXG4gICAgcHJpc21hLmFwcGxpY2F0aW9uLmNvdW50KHsgd2hlcmU6IHsgdXNlcklkLCBzdGF0dXM6ICdzZWxlY3RlZCcgfSB9KSxcclxuICAgIHByaXNtYS5hcHBsaWNhdGlvbi5jb3VudCh7IHdoZXJlOiB7IHVzZXJJZCwgc3RhdHVzOiAnYXJjaGl2ZWQnIH0gfSksXHJcbiAgXSlcclxuICByZXR1cm4geyBzYXZlZCwgYXBwbGllZCwgcmVqZWN0ZWQsIHNlbGVjdGVkLCBhcmNoaXZlZCB9XHJcbn1cclxuXHJcbiJdLCJuYW1lcyI6WyJwcmlzbWEiLCJ1cGRhdGVBcHBsaWNhdGlvblN0YXR1cyIsInVzZXJJZCIsImpvYklkIiwic3RhdHVzIiwiYXBwbGllZERhdGUiLCJEYXRlIiwiYXBwIiwiYXBwbGljYXRpb24iLCJ1cHNlcnQiLCJ3aGVyZSIsInVzZXJJZF9qb2JJZCIsInVwZGF0ZSIsImNyZWF0ZSIsImdldFN0YXRzIiwic2F2ZWQiLCJhcHBsaWVkIiwicmVqZWN0ZWQiLCJzZWxlY3RlZCIsImFyY2hpdmVkIiwiUHJvbWlzZSIsImFsbCIsImNvdW50Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/services/applicationService.ts\n");

/***/ }),

/***/ "(rsc)/./lib/validation.ts":
/*!***************************!*\
  !*** ./lib/validation.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   JOB_TRACKING_STATUSES: () => (/* binding */ JOB_TRACKING_STATUSES),\n/* harmony export */   applicationSchema: () => (/* binding */ applicationSchema),\n/* harmony export */   jobFilterSchema: () => (/* binding */ jobFilterSchema),\n/* harmony export */   loginSchema: () => (/* binding */ loginSchema),\n/* harmony export */   registerSchema: () => (/* binding */ registerSchema),\n/* harmony export */   resumeRequestSchema: () => (/* binding */ resumeRequestSchema)\n/* harmony export */ });\n/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! zod */ \"(rsc)/./node_modules/zod/v3/types.js\");\n\nconst registerSchema = zod__WEBPACK_IMPORTED_MODULE_0__.object({\n    name: zod__WEBPACK_IMPORTED_MODULE_0__.string().min(2),\n    email: zod__WEBPACK_IMPORTED_MODULE_0__.string().email(),\n    password: zod__WEBPACK_IMPORTED_MODULE_0__.string().min(6)\n});\nconst loginSchema = zod__WEBPACK_IMPORTED_MODULE_0__.object({\n    email: zod__WEBPACK_IMPORTED_MODULE_0__.string().email(),\n    password: zod__WEBPACK_IMPORTED_MODULE_0__.string().min(6)\n});\nconst jobFilterSchema = zod__WEBPACK_IMPORTED_MODULE_0__.object({\n    location: zod__WEBPACK_IMPORTED_MODULE_0__.string().optional(),\n    jobType: zod__WEBPACK_IMPORTED_MODULE_0__.string().optional(),\n    q: zod__WEBPACK_IMPORTED_MODULE_0__.string().optional()\n});\nconst JOB_TRACKING_STATUSES = [\n    'new',\n    'saved',\n    'applied',\n    'rejected',\n    'selected',\n    'archived'\n];\nconst applicationSchema = zod__WEBPACK_IMPORTED_MODULE_0__.object({\n    jobId: zod__WEBPACK_IMPORTED_MODULE_0__.string().cuid(),\n    status: zod__WEBPACK_IMPORTED_MODULE_0__[\"enum\"](JOB_TRACKING_STATUSES)\n});\nconst resumeRequestSchema = zod__WEBPACK_IMPORTED_MODULE_0__.object({\n    jobId: zod__WEBPACK_IMPORTED_MODULE_0__.string().cuid(),\n    profile: zod__WEBPACK_IMPORTED_MODULE_0__.string().min(20)\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvdmFsaWRhdGlvbi50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQXVCO0FBRWhCLE1BQU1DLGlCQUFpQkQsdUNBQVEsQ0FBQztJQUNyQ0csTUFBTUgsdUNBQVEsR0FBR0ssR0FBRyxDQUFDO0lBQ3JCQyxPQUFPTix1Q0FBUSxHQUFHTSxLQUFLO0lBQ3ZCQyxVQUFVUCx1Q0FBUSxHQUFHSyxHQUFHLENBQUM7QUFDM0IsR0FBRTtBQUVLLE1BQU1HLGNBQWNSLHVDQUFRLENBQUM7SUFDbENNLE9BQU9OLHVDQUFRLEdBQUdNLEtBQUs7SUFDdkJDLFVBQVVQLHVDQUFRLEdBQUdLLEdBQUcsQ0FBQztBQUMzQixHQUFFO0FBRUssTUFBTUksa0JBQWtCVCx1Q0FBUSxDQUFDO0lBQ3RDVSxVQUFVVix1Q0FBUSxHQUFHVyxRQUFRO0lBQzdCQyxTQUFTWix1Q0FBUSxHQUFHVyxRQUFRO0lBQzVCRSxHQUFHYix1Q0FBUSxHQUFHVyxRQUFRO0FBQ3hCLEdBQUU7QUFFSyxNQUFNRyx3QkFBd0I7SUFBQztJQUFPO0lBQVM7SUFBVztJQUFZO0lBQVk7Q0FBVyxDQUFTO0FBR3RHLE1BQU1DLG9CQUFvQmYsdUNBQVEsQ0FBQztJQUN4Q2dCLE9BQU9oQix1Q0FBUSxHQUFHaUIsSUFBSTtJQUN0QkMsUUFBUWxCLHdDQUFNLENBQUNjO0FBQ2pCLEdBQUU7QUFFSyxNQUFNTSxzQkFBc0JwQix1Q0FBUSxDQUFDO0lBQzFDZ0IsT0FBT2hCLHVDQUFRLEdBQUdpQixJQUFJO0lBQ3RCSSxTQUFTckIsdUNBQVEsR0FBR0ssR0FBRyxDQUFDO0FBQzFCLEdBQUUiLCJzb3VyY2VzIjpbIkQ6XFxKb2IgRWNvc3lzdGVtXFxsaWJcXHZhbGlkYXRpb24udHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCdcclxuXHJcbmV4cG9ydCBjb25zdCByZWdpc3RlclNjaGVtYSA9IHoub2JqZWN0KHtcclxuICBuYW1lOiB6LnN0cmluZygpLm1pbigyKSxcclxuICBlbWFpbDogei5zdHJpbmcoKS5lbWFpbCgpLFxyXG4gIHBhc3N3b3JkOiB6LnN0cmluZygpLm1pbig2KSxcclxufSlcclxuXHJcbmV4cG9ydCBjb25zdCBsb2dpblNjaGVtYSA9IHoub2JqZWN0KHtcclxuICBlbWFpbDogei5zdHJpbmcoKS5lbWFpbCgpLFxyXG4gIHBhc3N3b3JkOiB6LnN0cmluZygpLm1pbig2KSxcclxufSlcclxuXHJcbmV4cG9ydCBjb25zdCBqb2JGaWx0ZXJTY2hlbWEgPSB6Lm9iamVjdCh7XHJcbiAgbG9jYXRpb246IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcclxuICBqb2JUeXBlOiB6LnN0cmluZygpLm9wdGlvbmFsKCksXHJcbiAgcTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxyXG59KVxyXG5cclxuZXhwb3J0IGNvbnN0IEpPQl9UUkFDS0lOR19TVEFUVVNFUyA9IFsnbmV3JywgJ3NhdmVkJywgJ2FwcGxpZWQnLCAncmVqZWN0ZWQnLCAnc2VsZWN0ZWQnLCAnYXJjaGl2ZWQnXSBhcyBjb25zdFxyXG5leHBvcnQgdHlwZSBKb2JUcmFja2luZ1N0YXR1cyA9ICh0eXBlb2YgSk9CX1RSQUNLSU5HX1NUQVRVU0VTKVtudW1iZXJdXHJcblxyXG5leHBvcnQgY29uc3QgYXBwbGljYXRpb25TY2hlbWEgPSB6Lm9iamVjdCh7XHJcbiAgam9iSWQ6IHouc3RyaW5nKCkuY3VpZCgpLFxyXG4gIHN0YXR1czogei5lbnVtKEpPQl9UUkFDS0lOR19TVEFUVVNFUyksXHJcbn0pXHJcblxyXG5leHBvcnQgY29uc3QgcmVzdW1lUmVxdWVzdFNjaGVtYSA9IHoub2JqZWN0KHtcclxuICBqb2JJZDogei5zdHJpbmcoKS5jdWlkKCksXHJcbiAgcHJvZmlsZTogei5zdHJpbmcoKS5taW4oMjApLFxyXG59KVxyXG5cclxuIl0sIm5hbWVzIjpbInoiLCJyZWdpc3RlclNjaGVtYSIsIm9iamVjdCIsIm5hbWUiLCJzdHJpbmciLCJtaW4iLCJlbWFpbCIsInBhc3N3b3JkIiwibG9naW5TY2hlbWEiLCJqb2JGaWx0ZXJTY2hlbWEiLCJsb2NhdGlvbiIsIm9wdGlvbmFsIiwiam9iVHlwZSIsInEiLCJKT0JfVFJBQ0tJTkdfU1RBVFVTRVMiLCJhcHBsaWNhdGlvblNjaGVtYSIsImpvYklkIiwiY3VpZCIsInN0YXR1cyIsImVudW0iLCJyZXN1bWVSZXF1ZXN0U2NoZW1hIiwicHJvZmlsZSJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./lib/validation.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/ms","vendor-chunks/zod","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/lodash.isplainobject","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fapplications%2Froute&page=%2Fapi%2Fapplications%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fapplications%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();