"use strict";
(self["webpackChunkihc_frontend"] = self["webpackChunkihc_frontend"] || []).push([["common"],{

/***/ 5809:
/*!***********************************************!*\
  !*** ./src/app/peticiones/pedidos.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PedidosService: () => (/* binding */ PedidosService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



class PedidosService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/pedidos`;
  }
  crearPedido(data) {
    return this.http.post(`${this.apiUrl}`, data);
  }
  obtenerPedidosUsuario() {
    return this.http.get(`${this.apiUrl}`);
  }
  obtenerDetallePedido(pedido_id) {
    return this.http.get(`${this.apiUrl}/${pedido_id}`);
  }
  obtenerTodosPedidos() {
    return this.http.get(`${this.apiUrl}/admin/todos`);
  }
  actualizarEstadoPedido(pedido_id, estado) {
    return this.http.put(`${this.apiUrl}/${pedido_id}`, {
      estado
    });
  }
  static {
    this.ɵfac = function PedidosService_Factory(t) {
      return new (t || PedidosService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: PedidosService,
      factory: PedidosService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 7498:
/*!*************************************************!*\
  !*** ./src/app/peticiones/productos.service.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductosService: () => (/* binding */ ProductosService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



class ProductosService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/productos`;
  }
  obtenerProductos() {
    return this.http.get(`${this.apiUrl}`);
  }
  obtenerTodosProductos() {
    return this.http.get(`${this.apiUrl}/admin/todos`);
  }
  obtenerProductoPorId(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  crearProducto(producto) {
    return this.http.post(`${this.apiUrl}`, producto);
  }
  actualizarProducto(id, producto) {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
  eliminarProducto(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.ɵfac = function ProductosService_Factory(t) {
      return new (t || ProductosService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: ProductosService,
      factory: ProductosService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=common.js.map