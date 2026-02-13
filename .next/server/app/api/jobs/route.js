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
exports.id = "app/api/jobs/route";
exports.ids = ["app/api/jobs/route"];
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

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fjobs%2Froute&page=%2Fapi%2Fjobs%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fjobs%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fjobs%2Froute&page=%2Fapi%2Fjobs%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fjobs%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Job_Ecosystem_app_api_jobs_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/jobs/route.ts */ \"(rsc)/./app/api/jobs/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/jobs/route\",\n        pathname: \"/api/jobs\",\n        filename: \"route\",\n        bundlePath: \"app/api/jobs/route\"\n    },\n    resolvedPagePath: \"D:\\\\Job Ecosystem\\\\app\\\\api\\\\jobs\\\\route.ts\",\n    nextConfigOutput,\n    userland: D_Job_Ecosystem_app_api_jobs_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZqb2JzJTJGcm91dGUmcGFnZT0lMkZhcGklMkZqb2JzJTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGam9icyUyRnJvdXRlLnRzJmFwcERpcj1EJTNBJTVDSm9iJTIwRWNvc3lzdGVtJTVDYXBwJnBhZ2VFeHRlbnNpb25zPXRzeCZwYWdlRXh0ZW5zaW9ucz10cyZwYWdlRXh0ZW5zaW9ucz1qc3gmcGFnZUV4dGVuc2lvbnM9anMmcm9vdERpcj1EJTNBJTVDSm9iJTIwRWNvc3lzdGVtJmlzRGV2PXRydWUmdHNjb25maWdQYXRoPXRzY29uZmlnLmpzb24mYmFzZVBhdGg9JmFzc2V0UHJlZml4PSZuZXh0Q29uZmlnT3V0cHV0PSZwcmVmZXJyZWRSZWdpb249Jm1pZGRsZXdhcmVDb25maWc9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUErRjtBQUN2QztBQUNxQjtBQUNMO0FBQ3hFO0FBQ0E7QUFDQTtBQUNBLHdCQUF3Qix5R0FBbUI7QUFDM0M7QUFDQSxjQUFjLGtFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsc0RBQXNEO0FBQzlEO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQzBGOztBQUUxRiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCJEOlxcXFxKb2IgRWNvc3lzdGVtXFxcXGFwcFxcXFxhcGlcXFxcam9ic1xcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvam9icy9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL2pvYnNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2pvYnMvcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJEOlxcXFxKb2IgRWNvc3lzdGVtXFxcXGFwcFxcXFxhcGlcXFxcam9ic1xcXFxyb3V0ZS50c1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5mdW5jdGlvbiBwYXRjaEZldGNoKCkge1xuICAgIHJldHVybiBfcGF0Y2hGZXRjaCh7XG4gICAgICAgIHdvcmtBc3luY1N0b3JhZ2UsXG4gICAgICAgIHdvcmtVbml0QXN5bmNTdG9yYWdlXG4gICAgfSk7XG59XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBwYXRjaEZldGNoLCAgfTtcblxuLy8jIHNvdXJjZU1hcHBpbmdVUkw9YXBwLXJvdXRlLmpzLm1hcCJdLCJuYW1lcyI6W10sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fjobs%2Froute&page=%2Fapi%2Fjobs%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fjobs%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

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

/***/ "(rsc)/./app/api/jobs/route.ts":
/*!*******************************!*\
  !*** ./app/api/jobs/route.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _lib_validation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/validation */ \"(rsc)/./lib/validation.ts\");\n/* harmony import */ var _lib_services_jobService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/services/jobService */ \"(rsc)/./lib/services/jobService.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n\n\n\n\nasync function GET(request) {\n    const user = await (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.getCurrentUser)();\n    const { searchParams } = new URL(request.url);\n    const filters = _lib_validation__WEBPACK_IMPORTED_MODULE_1__.jobFilterSchema.parse({\n        location: searchParams.get('location') || undefined,\n        jobType: searchParams.get('jobType') || undefined,\n        q: searchParams.get('q') || undefined\n    });\n    const jobs = await (0,_lib_services_jobService__WEBPACK_IMPORTED_MODULE_2__.listJobs)(filters, user?.id);\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        jobs\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2pvYnMvcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBMEM7QUFDUTtBQUNFO0FBQ1Q7QUFFcEMsZUFBZUksSUFBSUMsT0FBZ0I7SUFDeEMsTUFBTUMsT0FBTyxNQUFNSCx5REFBY0E7SUFDakMsTUFBTSxFQUFFSSxZQUFZLEVBQUUsR0FBRyxJQUFJQyxJQUFJSCxRQUFRSSxHQUFHO0lBQzVDLE1BQU1DLFVBQVVULDREQUFlQSxDQUFDVSxLQUFLLENBQUM7UUFDcENDLFVBQVVMLGFBQWFNLEdBQUcsQ0FBQyxlQUFlQztRQUMxQ0MsU0FBU1IsYUFBYU0sR0FBRyxDQUFDLGNBQWNDO1FBQ3hDRSxHQUFHVCxhQUFhTSxHQUFHLENBQUMsUUFBUUM7SUFDOUI7SUFFQSxNQUFNRyxPQUFPLE1BQU1mLGtFQUFRQSxDQUFDUSxTQUFTSixNQUFNWTtJQUMzQyxPQUFPbEIscURBQVlBLENBQUNtQixJQUFJLENBQUM7UUFBRUY7SUFBSztBQUNsQyIsInNvdXJjZXMiOlsiRDpcXEpvYiBFY29zeXN0ZW1cXGFwcFxcYXBpXFxqb2JzXFxyb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVzcG9uc2UgfSBmcm9tICduZXh0L3NlcnZlcidcclxuaW1wb3J0IHsgam9iRmlsdGVyU2NoZW1hIH0gZnJvbSAnQC9saWIvdmFsaWRhdGlvbidcclxuaW1wb3J0IHsgbGlzdEpvYnMgfSBmcm9tICdAL2xpYi9zZXJ2aWNlcy9qb2JTZXJ2aWNlJ1xyXG5pbXBvcnQgeyBnZXRDdXJyZW50VXNlciB9IGZyb20gJ0AvbGliL2F1dGgnXHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gR0VUKHJlcXVlc3Q6IFJlcXVlc3QpIHtcclxuICBjb25zdCB1c2VyID0gYXdhaXQgZ2V0Q3VycmVudFVzZXIoKVxyXG4gIGNvbnN0IHsgc2VhcmNoUGFyYW1zIH0gPSBuZXcgVVJMKHJlcXVlc3QudXJsKVxyXG4gIGNvbnN0IGZpbHRlcnMgPSBqb2JGaWx0ZXJTY2hlbWEucGFyc2Uoe1xyXG4gICAgbG9jYXRpb246IHNlYXJjaFBhcmFtcy5nZXQoJ2xvY2F0aW9uJykgfHwgdW5kZWZpbmVkLFxyXG4gICAgam9iVHlwZTogc2VhcmNoUGFyYW1zLmdldCgnam9iVHlwZScpIHx8IHVuZGVmaW5lZCxcclxuICAgIHE6IHNlYXJjaFBhcmFtcy5nZXQoJ3EnKSB8fCB1bmRlZmluZWQsXHJcbiAgfSlcclxuXHJcbiAgY29uc3Qgam9icyA9IGF3YWl0IGxpc3RKb2JzKGZpbHRlcnMsIHVzZXI/LmlkKVxyXG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGpvYnMgfSlcclxufVxyXG5cclxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImpvYkZpbHRlclNjaGVtYSIsImxpc3RKb2JzIiwiZ2V0Q3VycmVudFVzZXIiLCJHRVQiLCJyZXF1ZXN0IiwidXNlciIsInNlYXJjaFBhcmFtcyIsIlVSTCIsInVybCIsImZpbHRlcnMiLCJwYXJzZSIsImxvY2F0aW9uIiwiZ2V0IiwidW5kZWZpbmVkIiwiam9iVHlwZSIsInEiLCJqb2JzIiwiaWQiLCJqc29uIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./app/api/jobs/route.ts\n");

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

/***/ "(rsc)/./lib/services/jobService.ts":
/*!************************************!*\
  !*** ./lib/services/jobService.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   listJobs: () => (/* binding */ listJobs),\n/* harmony export */   upsertJobs: () => (/* binding */ upsertJobs)\n/* harmony export */ });\n/* harmony import */ var _prisma__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../prisma */ \"(rsc)/./lib/prisma.ts\");\n\nasync function listJobs(filters, userId) {\n    const where = {};\n    if (filters.location) {\n        where.location = {\n            contains: filters.location,\n            mode: 'insensitive'\n        };\n    }\n    if (filters.jobType) {\n        where.jobType = {\n            equals: filters.jobType,\n            mode: 'insensitive'\n        };\n    }\n    if (filters.q) {\n        where.OR = [\n            {\n                title: {\n                    contains: filters.q,\n                    mode: 'insensitive'\n                }\n            },\n            {\n                description: {\n                    contains: filters.q,\n                    mode: 'insensitive'\n                }\n            }\n        ];\n    }\n    if (userId === undefined) {\n        return _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.job.findMany({\n            where,\n            orderBy: {\n                createdAt: 'desc'\n            },\n            take: 100\n        });\n    }\n    const jobs = await _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.job.findMany({\n        where,\n        orderBy: {\n            createdAt: 'desc'\n        },\n        take: 100,\n        include: {\n            applications: {\n                where: {\n                    userId\n                },\n                take: 1,\n                select: {\n                    status: true\n                }\n            }\n        }\n    });\n    return jobs.map((job)=>{\n        const app = job.applications?.[0];\n        return {\n            ...job,\n            applications: undefined,\n            myStatus: app?.status ?? 'new'\n        };\n    });\n}\nasync function upsertJobs(jobs) {\n    for (const job of jobs){\n        try {\n            await _prisma__WEBPACK_IMPORTED_MODULE_0__.prisma.job.upsert({\n                where: {\n                    title_company_location: {\n                        title: job.title,\n                        company: job.company,\n                        location: job.location\n                    }\n                },\n                update: {\n                    description: job.description,\n                    salary: job.salary,\n                    jobType: job.jobType,\n                    source: job.source,\n                    url: job.url\n                },\n                create: job\n            });\n        } catch (e) {\n            // ignore single record errors to keep scraping robust\n            // in production, log this to an error tracker\n            console.error('Failed to upsert job', job.title, e);\n        }\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvc2VydmljZXMvam9iU2VydmljZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFBa0M7QUFtQjNCLGVBQWVDLFNBQVNDLE9BQW1CLEVBQUVDLE1BQWU7SUFDakUsTUFBTUMsUUFBYSxDQUFDO0lBRXBCLElBQUlGLFFBQVFHLFFBQVEsRUFBRTtRQUNwQkQsTUFBTUMsUUFBUSxHQUFHO1lBQUVDLFVBQVVKLFFBQVFHLFFBQVE7WUFBRUUsTUFBTTtRQUFjO0lBQ3JFO0lBRUEsSUFBSUwsUUFBUU0sT0FBTyxFQUFFO1FBQ25CSixNQUFNSSxPQUFPLEdBQUc7WUFBRUMsUUFBUVAsUUFBUU0sT0FBTztZQUFFRCxNQUFNO1FBQWM7SUFDakU7SUFFQSxJQUFJTCxRQUFRUSxDQUFDLEVBQUU7UUFDYk4sTUFBTU8sRUFBRSxHQUFHO1lBQ1Q7Z0JBQUVDLE9BQU87b0JBQUVOLFVBQVVKLFFBQVFRLENBQUM7b0JBQUVILE1BQU07Z0JBQWM7WUFBRTtZQUN0RDtnQkFBRU0sYUFBYTtvQkFBRVAsVUFBVUosUUFBUVEsQ0FBQztvQkFBRUgsTUFBTTtnQkFBYztZQUFFO1NBQzdEO0lBQ0g7SUFFQSxJQUFJSixXQUFXVyxXQUFXO1FBQ3hCLE9BQU9kLDJDQUFNQSxDQUFDZSxHQUFHLENBQUNDLFFBQVEsQ0FBQztZQUN6Qlo7WUFDQWEsU0FBUztnQkFBRUMsV0FBVztZQUFPO1lBQzdCQyxNQUFNO1FBQ1I7SUFDRjtJQUVBLE1BQU1DLE9BQU8sTUFBTXBCLDJDQUFNQSxDQUFDZSxHQUFHLENBQUNDLFFBQVEsQ0FBQztRQUNyQ1o7UUFDQWEsU0FBUztZQUFFQyxXQUFXO1FBQU87UUFDN0JDLE1BQU07UUFDTkUsU0FBUztZQUNQQyxjQUFjO2dCQUNabEIsT0FBTztvQkFBRUQ7Z0JBQU87Z0JBQ2hCZ0IsTUFBTTtnQkFDTkksUUFBUTtvQkFBRUMsUUFBUTtnQkFBSztZQUN6QjtRQUNGO0lBQ0Y7SUFFQSxPQUFPSixLQUFLSyxHQUFHLENBQUMsQ0FBQ1Y7UUFDZixNQUFNVyxNQUFNWCxJQUFJTyxZQUFZLEVBQUUsQ0FBQyxFQUFFO1FBQ2pDLE9BQU87WUFDTCxHQUFHUCxHQUFHO1lBQ05PLGNBQWNSO1lBQ2RhLFVBQVVELEtBQUtGLFVBQVU7UUFDM0I7SUFDRjtBQUNGO0FBRU8sZUFBZUksV0FBV1IsSUFBZ0I7SUFDL0MsS0FBSyxNQUFNTCxPQUFPSyxLQUFNO1FBQ3RCLElBQUk7WUFDRixNQUFNcEIsMkNBQU1BLENBQUNlLEdBQUcsQ0FBQ2MsTUFBTSxDQUFDO2dCQUN0QnpCLE9BQU87b0JBQ0wwQix3QkFBd0I7d0JBQ3RCbEIsT0FBT0csSUFBSUgsS0FBSzt3QkFDaEJtQixTQUFTaEIsSUFBSWdCLE9BQU87d0JBQ3BCMUIsVUFBVVUsSUFBSVYsUUFBUTtvQkFDeEI7Z0JBQ0Y7Z0JBQ0EyQixRQUFRO29CQUNObkIsYUFBYUUsSUFBSUYsV0FBVztvQkFDNUJvQixRQUFRbEIsSUFBSWtCLE1BQU07b0JBQ2xCekIsU0FBU08sSUFBSVAsT0FBTztvQkFDcEIwQixRQUFRbkIsSUFBSW1CLE1BQU07b0JBQ2xCQyxLQUFLcEIsSUFBSW9CLEdBQUc7Z0JBQ2Q7Z0JBQ0FDLFFBQVFyQjtZQUNWO1FBQ0YsRUFBRSxPQUFPc0IsR0FBRztZQUNWLHNEQUFzRDtZQUN0RCw4Q0FBOEM7WUFDOUNDLFFBQVFDLEtBQUssQ0FBQyx3QkFBd0J4QixJQUFJSCxLQUFLLEVBQUV5QjtRQUNuRDtJQUNGO0FBQ0YiLCJzb3VyY2VzIjpbIkQ6XFxKb2IgRWNvc3lzdGVtXFxsaWJcXHNlcnZpY2VzXFxqb2JTZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHByaXNtYSB9IGZyb20gJy4uL3ByaXNtYSdcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgSm9iRmlsdGVycyB7XHJcbiAgbG9jYXRpb24/OiBzdHJpbmdcclxuICBqb2JUeXBlPzogc3RyaW5nXHJcbiAgcT86IHN0cmluZ1xyXG59XHJcblxyXG5leHBvcnQgdHlwZSBKb2JJbnB1dCA9IHtcclxuICB0aXRsZTogc3RyaW5nXHJcbiAgY29tcGFueTogc3RyaW5nXHJcbiAgbG9jYXRpb246IHN0cmluZ1xyXG4gIHNhbGFyeTogc3RyaW5nIHwgbnVsbFxyXG4gIGpvYlR5cGU6IHN0cmluZ1xyXG4gIGRlc2NyaXB0aW9uOiBzdHJpbmdcclxuICBzb3VyY2U6IHN0cmluZ1xyXG4gIHVybDogc3RyaW5nXHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0Sm9icyhmaWx0ZXJzOiBKb2JGaWx0ZXJzLCB1c2VySWQ/OiBzdHJpbmcpIHtcclxuICBjb25zdCB3aGVyZTogYW55ID0ge31cclxuXHJcbiAgaWYgKGZpbHRlcnMubG9jYXRpb24pIHtcclxuICAgIHdoZXJlLmxvY2F0aW9uID0geyBjb250YWluczogZmlsdGVycy5sb2NhdGlvbiwgbW9kZTogJ2luc2Vuc2l0aXZlJyB9XHJcbiAgfVxyXG5cclxuICBpZiAoZmlsdGVycy5qb2JUeXBlKSB7XHJcbiAgICB3aGVyZS5qb2JUeXBlID0geyBlcXVhbHM6IGZpbHRlcnMuam9iVHlwZSwgbW9kZTogJ2luc2Vuc2l0aXZlJyB9XHJcbiAgfVxyXG5cclxuICBpZiAoZmlsdGVycy5xKSB7XHJcbiAgICB3aGVyZS5PUiA9IFtcclxuICAgICAgeyB0aXRsZTogeyBjb250YWluczogZmlsdGVycy5xLCBtb2RlOiAnaW5zZW5zaXRpdmUnIH0gfSxcclxuICAgICAgeyBkZXNjcmlwdGlvbjogeyBjb250YWluczogZmlsdGVycy5xLCBtb2RlOiAnaW5zZW5zaXRpdmUnIH0gfSxcclxuICAgIF1cclxuICB9XHJcblxyXG4gIGlmICh1c2VySWQgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgcmV0dXJuIHByaXNtYS5qb2IuZmluZE1hbnkoe1xyXG4gICAgICB3aGVyZSxcclxuICAgICAgb3JkZXJCeTogeyBjcmVhdGVkQXQ6ICdkZXNjJyB9LFxyXG4gICAgICB0YWtlOiAxMDAsXHJcbiAgICB9KVxyXG4gIH1cclxuXHJcbiAgY29uc3Qgam9icyA9IGF3YWl0IHByaXNtYS5qb2IuZmluZE1hbnkoe1xyXG4gICAgd2hlcmUsXHJcbiAgICBvcmRlckJ5OiB7IGNyZWF0ZWRBdDogJ2Rlc2MnIH0sXHJcbiAgICB0YWtlOiAxMDAsXHJcbiAgICBpbmNsdWRlOiB7XHJcbiAgICAgIGFwcGxpY2F0aW9uczoge1xyXG4gICAgICAgIHdoZXJlOiB7IHVzZXJJZCB9LFxyXG4gICAgICAgIHRha2U6IDEsXHJcbiAgICAgICAgc2VsZWN0OiB7IHN0YXR1czogdHJ1ZSB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9KVxyXG5cclxuICByZXR1cm4gam9icy5tYXAoKGpvYikgPT4ge1xyXG4gICAgY29uc3QgYXBwID0gam9iLmFwcGxpY2F0aW9ucz8uWzBdXHJcbiAgICByZXR1cm4ge1xyXG4gICAgICAuLi5qb2IsXHJcbiAgICAgIGFwcGxpY2F0aW9uczogdW5kZWZpbmVkLFxyXG4gICAgICBteVN0YXR1czogYXBwPy5zdGF0dXMgPz8gJ25ldycsXHJcbiAgICB9XHJcbiAgfSlcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwc2VydEpvYnMoam9iczogSm9iSW5wdXRbXSk6IFByb21pc2U8dm9pZD4ge1xyXG4gIGZvciAoY29uc3Qgam9iIG9mIGpvYnMpIHtcclxuICAgIHRyeSB7XHJcbiAgICAgIGF3YWl0IHByaXNtYS5qb2IudXBzZXJ0KHtcclxuICAgICAgICB3aGVyZToge1xyXG4gICAgICAgICAgdGl0bGVfY29tcGFueV9sb2NhdGlvbjoge1xyXG4gICAgICAgICAgICB0aXRsZTogam9iLnRpdGxlLFxyXG4gICAgICAgICAgICBjb21wYW55OiBqb2IuY29tcGFueSxcclxuICAgICAgICAgICAgbG9jYXRpb246IGpvYi5sb2NhdGlvbixcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICB1cGRhdGU6IHtcclxuICAgICAgICAgIGRlc2NyaXB0aW9uOiBqb2IuZGVzY3JpcHRpb24sXHJcbiAgICAgICAgICBzYWxhcnk6IGpvYi5zYWxhcnksXHJcbiAgICAgICAgICBqb2JUeXBlOiBqb2Iuam9iVHlwZSxcclxuICAgICAgICAgIHNvdXJjZTogam9iLnNvdXJjZSxcclxuICAgICAgICAgIHVybDogam9iLnVybCxcclxuICAgICAgICB9LFxyXG4gICAgICAgIGNyZWF0ZTogam9iLFxyXG4gICAgICB9KVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAvLyBpZ25vcmUgc2luZ2xlIHJlY29yZCBlcnJvcnMgdG8ga2VlcCBzY3JhcGluZyByb2J1c3RcclxuICAgICAgLy8gaW4gcHJvZHVjdGlvbiwgbG9nIHRoaXMgdG8gYW4gZXJyb3IgdHJhY2tlclxyXG4gICAgICBjb25zb2xlLmVycm9yKCdGYWlsZWQgdG8gdXBzZXJ0IGpvYicsIGpvYi50aXRsZSwgZSlcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbiJdLCJuYW1lcyI6WyJwcmlzbWEiLCJsaXN0Sm9icyIsImZpbHRlcnMiLCJ1c2VySWQiLCJ3aGVyZSIsImxvY2F0aW9uIiwiY29udGFpbnMiLCJtb2RlIiwiam9iVHlwZSIsImVxdWFscyIsInEiLCJPUiIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJ1bmRlZmluZWQiLCJqb2IiLCJmaW5kTWFueSIsIm9yZGVyQnkiLCJjcmVhdGVkQXQiLCJ0YWtlIiwiam9icyIsImluY2x1ZGUiLCJhcHBsaWNhdGlvbnMiLCJzZWxlY3QiLCJzdGF0dXMiLCJtYXAiLCJhcHAiLCJteVN0YXR1cyIsInVwc2VydEpvYnMiLCJ1cHNlcnQiLCJ0aXRsZV9jb21wYW55X2xvY2F0aW9uIiwiY29tcGFueSIsInVwZGF0ZSIsInNhbGFyeSIsInNvdXJjZSIsInVybCIsImNyZWF0ZSIsImUiLCJjb25zb2xlIiwiZXJyb3IiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/services/jobService.ts\n");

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
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/ms","vendor-chunks/zod","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/lodash.isplainobject","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fjobs%2Froute&page=%2Fapi%2Fjobs%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fjobs%2Froute.ts&appDir=D%3A%5CJob%20Ecosystem%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CJob%20Ecosystem&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();