"use strict";
(self["webpackChunkihc_frontend"] = self["webpackChunkihc_frontend"] || []).push([["src_app_modules_productos_productos_module_ts"],{

/***/ 9842:
/*!**********************************************************************************!*\
  !*** ./src/app/modules/productos/detalle-producto/detalle-producto.component.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DetalleProductoComponent: () => (/* binding */ DetalleProductoComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _peticiones_productos_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../peticiones/productos.service */ 7498);
/* harmony import */ var _servicios_carrito_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../servicios/carrito.service */ 7591);
/* harmony import */ var _autenticaciones_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../autenticaciones/auth.service */ 1199);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 4456);







function DetalleProductoComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.error);
  }
}
function DetalleProductoComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.mensaje);
  }
}
function DetalleProductoComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DetalleProductoComponent_section_5_img_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "img", 22);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", ctx_r0.producto.imagen_url, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"])("alt", ctx_r0.producto.nombre);
  }
}
function DetalleProductoComponent_section_5_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.producto.categoria || "DulceMiel");
  }
}
function DetalleProductoComponent_section_5_p_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Inicia sesion para comprar.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DetalleProductoComponent_section_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section", 9)(1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, DetalleProductoComponent_section_5_img_2_Template, 1, 2, "img", 11)(3, DetalleProductoComponent_section_5_div_3_Template, 2, 1, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 13)(5, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "strong", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](13, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 17)(17, "label", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "Cantidad");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "input", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function DetalleProductoComponent_section_5_Template_input_ngModelChange_19_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r0.cantidad, $event) || (ctx_r0.cantidad = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DetalleProductoComponent_section_5_Template_button_click_20_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r0.agregar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21, " Agregar al carrito ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](22, DetalleProductoComponent_section_5_p_22_Template, 2, 0, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.producto.imagen_url);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r0.producto.imagen_url);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.producto.categoria || "General");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.producto.nombre);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.producto.descripcion || "Producto disponible en tienda.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind4"](13, 11, ctx_r0.producto.precio, "PEN", "S/ ", "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("Stock disponible: ", ctx_r0.producto.stock, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("max", ctx_r0.producto.stock);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.cantidad);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx_r0.isLoggedIn || ctx_r0.producto.stock <= 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r0.isLoggedIn);
  }
}
class DetalleProductoComponent {
  constructor(route, router, productosService, carritoService, authService) {
    this.route = route;
    this.router = router;
    this.productosService = productosService;
    this.carritoService = carritoService;
    this.authService = authService;
    this.producto = null;
    this.cantidad = 1;
    this.loading = true;
    this.error = '';
    this.mensaje = '';
    this.isLoggedIn = false;
  }
  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/productos']);
      return;
    }
    this.productosService.obtenerProductoPorId(id).subscribe({
      next: response => {
        this.producto = response.data;
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.message || 'Producto no encontrado.';
        this.loading = false;
      }
    });
  }
  agregar() {
    if (!this.producto) {
      return;
    }
    const cantidad = Math.max(1, Math.min(Number(this.cantidad) || 1, this.producto.stock));
    this.carritoService.agregarProducto(this.producto.id, cantidad).subscribe({
      next: () => this.mensaje = 'Producto agregado al carrito.',
      error: err => this.error = err.error?.message || 'No se pudo agregar al carrito.'
    });
  }
  static {
    this.ɵfac = function DetalleProductoComponent_Factory(t) {
      return new (t || DetalleProductoComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_peticiones_productos_service__WEBPACK_IMPORTED_MODULE_0__.ProductosService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_servicios_carrito_service__WEBPACK_IMPORTED_MODULE_1__.CarritoService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_autenticaciones_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: DetalleProductoComponent,
      selectors: [["app-detalle-producto"]],
      decls: 6,
      vars: 4,
      consts: [["routerLink", "/productos", 1, "btn", "btn-link", "px-0", "mb-3"], ["class", "alert alert-danger", 4, "ngIf"], ["class", "alert alert-success", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], ["class", "detail", 4, "ngIf"], [1, "alert", "alert-danger"], [1, "alert", "alert-success"], [1, "text-center", "py-5"], [1, "spinner-border", "text-primary"], [1, "detail"], [1, "image"], [3, "src", "alt", 4, "ngIf"], ["class", "image-fallback", 4, "ngIf"], [1, "info"], [1, "badge", "text-bg-secondary"], [1, "price"], [1, "d-block", "mb-3"], [1, "quantity"], ["for", "detalle-cantidad", 1, "form-label"], ["id", "detalle-cantidad", "type", "number", "min", "1", 1, "form-control", 3, "ngModelChange", "max", "ngModel"], ["type", "button", 1, "btn", "btn-primary", "btn-lg", "mt-3", 3, "click", "disabled"], ["class", "text-muted mt-2", 4, "ngIf"], [3, "src", "alt"], [1, "image-fallback"], [1, "text-muted", "mt-2"]],
      template: function DetalleProductoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "a", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Volver a productos");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, DetalleProductoComponent_div_2_Template, 2, 1, "div", 1)(3, DetalleProductoComponent_div_3_Template, 2, 1, "div", 2)(4, DetalleProductoComponent_div_4_Template, 2, 0, "div", 3)(5, DetalleProductoComponent_section_5_Template, 23, 16, "section", 4);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.error);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.mensaje);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.producto);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.MaxValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_5__.CurrencyPipe],
      styles: [".detail[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(280px, 1.1fr) minmax(280px, 0.9fr);\n  gap: 2rem;\n  align-items: start;\n}\n\n.image[_ngcontent-%COMP%] {\n  overflow: hidden;\n  aspect-ratio: 4/3;\n  border-radius: 8px;\n  background: #e9ecef;\n}\n\n.image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.image-fallback[_ngcontent-%COMP%] {\n  display: grid;\n  width: 100%;\n  height: 100%;\n  place-items: center;\n  background: #1f6b4d;\n  color: #fff8e7;\n  font-size: 2rem;\n  font-weight: 900;\n}\n\n.info[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border: 1px solid #dee2e6;\n  border-radius: 8px;\n  background: #fff;\n}\n\n.info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0.75rem 0;\n}\n\n.price[_ngcontent-%COMP%] {\n  display: block;\n  margin: 1rem 0 0.5rem;\n  font-size: 1.8rem;\n}\n\n.quantity[_ngcontent-%COMP%] {\n  max-width: 180px;\n}\n\n@media (max-width: 768px) {\n  .detail[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbW9kdWxlcy9wcm9kdWN0b3MvZGV0YWxsZS1wcm9kdWN0by9kZXRhbGxlLXByb2R1Y3RvLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsYUFBQTtFQUNBLGdFQUFBO0VBQ0EsU0FBQTtFQUNBLGtCQUFBO0FBQ0Y7O0FBRUE7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtBQUNGOztBQUVBO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtBQUNGOztBQUVBO0VBQ0UsYUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFDRjs7QUFFQTtFQUNFLGVBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDRjs7QUFFQTtFQUNFLGlCQUFBO0FBQ0Y7O0FBRUE7RUFDRSxjQUFBO0VBQ0EscUJBQUE7RUFDQSxpQkFBQTtBQUNGOztBQUVBO0VBQ0UsZ0JBQUE7QUFDRjs7QUFFQTtFQUNFO0lBQ0UsMEJBQUE7RUFDRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiLmRldGFpbCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogbWlubWF4KDI4MHB4LCAxLjFmcikgbWlubWF4KDI4MHB4LCAwLjlmcik7XG4gIGdhcDogMnJlbTtcbiAgYWxpZ24taXRlbXM6IHN0YXJ0O1xufVxuXG4uaW1hZ2Uge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBhc3BlY3QtcmF0aW86IDQgLyAzO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJhY2tncm91bmQ6ICNlOWVjZWY7XG59XG5cbi5pbWFnZSBpbWcge1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuICBvYmplY3QtZml0OiBjb3Zlcjtcbn1cblxuLmltYWdlLWZhbGxiYWNrIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgcGxhY2UtaXRlbXM6IGNlbnRlcjtcbiAgYmFja2dyb3VuZDogIzFmNmI0ZDtcbiAgY29sb3I6ICNmZmY4ZTc7XG4gIGZvbnQtc2l6ZTogMnJlbTtcbiAgZm9udC13ZWlnaHQ6IDkwMDtcbn1cblxuLmluZm8ge1xuICBwYWRkaW5nOiAxLjVyZW07XG4gIGJvcmRlcjogMXB4IHNvbGlkICNkZWUyZTY7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbn1cblxuLmluZm8gaDEge1xuICBtYXJnaW46IDAuNzVyZW0gMDtcbn1cblxuLnByaWNlIHtcbiAgZGlzcGxheTogYmxvY2s7XG4gIG1hcmdpbjogMXJlbSAwIDAuNXJlbTtcbiAgZm9udC1zaXplOiAxLjhyZW07XG59XG5cbi5xdWFudGl0eSB7XG4gIG1heC13aWR0aDogMTgwcHg7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuZGV0YWlsIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 4784:
/*!************************************************************************************!*\
  !*** ./src/app/modules/productos/listado-productos/listado-productos.component.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListadoProductosComponent: () => (/* binding */ ListadoProductosComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _peticiones_productos_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../peticiones/productos.service */ 7498);
/* harmony import */ var _servicios_carrito_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../servicios/carrito.service */ 7591);
/* harmony import */ var _autenticaciones_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../autenticaciones/auth.service */ 1199);
/* harmony import */ var _peticiones_sitio_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../peticiones/sitio.service */ 5015);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);








const _c0 = a0 => ["/productos", a0];
function ListadoProductosComponent_a_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "a", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "Mis pedidos");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function ListadoProductosComponent_img_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "img", 25);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("src", ctx_r0.slideActivo == null ? null : ctx_r0.slideActivo.imagen_url, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"])("alt", ctx_r0.slideActivo == null ? null : ctx_r0.slideActivo.titulo);
  }
}
function ListadoProductosComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 26)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "DulceMiel");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
function ListadoProductosComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 27)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.slideActivo.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.slideActivo.descripcion);
  }
}
function ListadoProductosComponent_article_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "article", 28)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Promocion activa");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "p")(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("", ctx_r0.promociones[0].descuento_porcentaje, "% OFF");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r0.promociones[0].titulo, "");
  }
}
function ListadoProductosComponent_section_28_button_4_img_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "img", 25);
  }
  if (rf & 2) {
    const item_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("src", item_r5.imagen_url, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"])("alt", item_r5.titulo);
  }
}
function ListadoProductosComponent_section_28_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ListadoProductosComponent_section_28_button_4_Template_button_click_0_listener() {
      const i_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r3).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.slideIndex = i_r4);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, ListadoProductosComponent_section_28_button_4_img_1_Template, 1, 2, "img", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const i_r4 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("active", i_r4 === ctx_r0.slideIndex);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", item_r5.imagen_url);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](item_r5.titulo);
  }
}
function ListadoProductosComponent_section_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 29)(1, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ListadoProductosComponent_section_28_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.moverSlide(-1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "\u2039");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, ListadoProductosComponent_section_28_button_4_Template, 4, 4, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ListadoProductosComponent_section_28_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.moverSlide(1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6, "\u203A");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r0.carrusel);
  }
}
function ListadoProductosComponent_option_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", item_r6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](item_r6);
  }
}
function ListadoProductosComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.error);
  }
}
function ListadoProductosComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.mensaje);
  }
}
function ListadoProductosComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function ListadoProductosComponent_section_44_article_1_img_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "img", 25);
  }
  if (rf & 2) {
    const producto_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("src", producto_r8.imagen_url, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"])("alt", producto_r8.nombre);
  }
}
function ListadoProductosComponent_section_44_article_1_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const producto_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](producto_r8.categoria || "Miel");
  }
}
function ListadoProductosComponent_section_44_article_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "Stock bajo");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function ListadoProductosComponent_section_44_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "article", 42)(1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, ListadoProductosComponent_section_44_article_1_img_2_Template, 1, 2, "img", 7)(3, ListadoProductosComponent_section_44_article_1_div_3_Template, 2, 1, "div", 44)(4, ListadoProductosComponent_section_44_article_1_span_4_Template, 2, 0, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 46)(6, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "div", 48)(13, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](15, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](16, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "div", 49)(19, "a", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](20, "Ver");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ListadoProductosComponent_section_44_article_1_Template_button_click_21_listener() {
      const producto_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.agregar(producto_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](22, " Agregar ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const producto_r8 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("low-stock", ctx_r0.esStockBajo(producto_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", producto_r8.imagen_url);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !producto_r8.imagen_url);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r0.esStockBajo(producto_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](producto_r8.categoria || "Natural");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](producto_r8.nombre);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](producto_r8.descripcion || "Producto apicola disponible.");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind4"](15, 14, producto_r8.precio, "PEN", "S/ ", "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("stock-low-text", ctx_r0.esStockBajo(producto_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("", producto_r8.stock, " und.");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction1"](19, _c0, producto_r8.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", !ctx_r0.isLoggedIn || producto_r8.stock <= 0);
  }
}
function ListadoProductosComponent_section_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, ListadoProductosComponent_section_44_article_1_Template, 23, 21, "article", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r0.productosFiltrados);
  }
}
function ListadoProductosComponent_p_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "No hay productos para mostrar.");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
class ListadoProductosComponent {
  constructor(productosService, carritoService, authService, sitioService) {
    this.productosService = productosService;
    this.carritoService = carritoService;
    this.authService = authService;
    this.sitioService = sitioService;
    this.productos = [];
    this.configuracion = null;
    this.carrusel = [];
    this.promociones = [];
    this.busqueda = '';
    this.categoria = '';
    this.slideIndex = 0;
    this.loading = true;
    this.error = '';
    this.mensaje = '';
    this.isLoggedIn = false;
  }
  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.authService.isLoggedIn$.subscribe(value => this.isLoggedIn = value);
    this.cargarInicio();
    this.cargarProductos();
  }
  get slideActivo() {
    return this.carrusel[this.slideIndex] || null;
  }
  get categorias() {
    return [...new Set(this.productos.map(p => p.categoria).filter(Boolean))];
  }
  get productosFiltrados() {
    const texto = this.busqueda.trim().toLowerCase();
    return this.productos.filter(producto => {
      const coincideTexto = !texto || producto.nombre.toLowerCase().includes(texto) || producto.descripcion?.toLowerCase().includes(texto);
      const coincideCategoria = !this.categoria || producto.categoria === this.categoria;
      return coincideTexto && coincideCategoria;
    });
  }
  cargarInicio() {
    this.sitioService.obtenerInicio().subscribe({
      next: response => {
        this.configuracion = response.configuracion;
        this.carrusel = response.carrusel || [];
        this.promociones = response.promociones || [];
      },
      error: () => {
        this.configuracion = null;
      }
    });
  }
  cargarProductos() {
    this.loading = true;
    this.productosService.obtenerProductos().subscribe({
      next: response => {
        this.productos = response.data || [];
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.message || 'No se pudieron cargar los productos.';
        this.loading = false;
      }
    });
  }
  moverSlide(delta) {
    if (!this.carrusel.length) {
      return;
    }
    this.slideIndex = (this.slideIndex + delta + this.carrusel.length) % this.carrusel.length;
  }
  irCatalogo() {
    document.getElementById('catalogo')?.scrollIntoView({
      behavior: 'smooth'
    });
  }
  esStockBajo(producto) {
    return producto.stock > 0 && producto.stock <= 5;
  }
  agregar(producto) {
    this.mensaje = '';
    this.error = '';
    this.carritoService.agregarProducto(producto.id, 1).subscribe({
      next: () => this.mensaje = `${producto.nombre} agregado al carrito.`,
      error: err => this.error = err.error?.message || 'No se pudo agregar al carrito.'
    });
  }
  static {
    this.ɵfac = function ListadoProductosComponent_Factory(t) {
      return new (t || ListadoProductosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_peticiones_productos_service__WEBPACK_IMPORTED_MODULE_0__.ProductosService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_servicios_carrito_service__WEBPACK_IMPORTED_MODULE_1__.CarritoService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_autenticaciones_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_peticiones_sitio_service__WEBPACK_IMPORTED_MODULE_3__.SitioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: ListadoProductosComponent,
      selectors: [["app-listado-productos"]],
      decls: 46,
      vars: 18,
      consts: [[1, "hero"], [1, "hero-copy"], [1, "eyebrow"], [1, "hero-actions"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["class", "btn btn-outline-dark", "routerLink", "/seguimiento", 4, "ngIf"], [1, "hero-media"], [3, "src", "alt", 4, "ngIf"], ["class", "honey-placeholder", 4, "ngIf"], ["class", "slide-caption", 4, "ngIf"], [1, "story-band"], ["class", "promo", 4, "ngIf"], ["class", "carousel-strip", 4, "ngIf"], ["id", "catalogo", 1, "catalog-header"], [1, "filters"], ["aria-label", "Buscar producto", "placeholder", "Buscar producto", 1, "form-control", 3, "ngModelChange", "ngModel"], ["aria-label", "Categor\u00EDa de productos", 1, "form-select", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "alert alert-danger mx-3", 4, "ngIf"], ["class", "alert alert-success mx-3", 4, "ngIf"], ["class", "text-center py-5", 4, "ngIf"], ["class", "product-grid", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["routerLink", "/seguimiento", 1, "btn", "btn-outline-dark"], [3, "src", "alt"], [1, "honey-placeholder"], [1, "slide-caption"], [1, "promo"], [1, "carousel-strip"], ["type", "button", "aria-label", "Anterior", 1, "round-btn", 3, "click"], [1, "carousel-track"], ["class", "thumb", "type", "button", 3, "active", "click", 4, "ngFor", "ngForOf"], ["type", "button", "aria-label", "Siguiente", 1, "round-btn", 3, "click"], ["type", "button", 1, "thumb", 3, "click"], [3, "value"], [1, "alert", "alert-danger", "mx-3"], [1, "alert", "alert-success", "mx-3"], [1, "text-center", "py-5"], [1, "spinner-border", "text-warning"], [1, "product-grid"], ["class", "product-card", 3, "low-stock", 4, "ngFor", "ngForOf"], [1, "product-card"], [1, "product-image"], ["class", "image-fallback", 4, "ngIf"], ["class", "stock-alert", 4, "ngIf"], [1, "product-body"], [1, "tag"], [1, "meta"], [1, "actions"], [1, "btn", "btn-outline-dark", 3, "routerLink"], ["type", "button", 1, "btn", "btn-primary", 3, "click", "disabled"], [1, "image-fallback"], [1, "stock-alert"], [1, "empty-state"]],
      template: function ListadoProductosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 0)(1, "div", 1)(2, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3, "Apicola artesanal");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "div", 3)(9, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ListadoProductosComponent_Template_button_click_9_listener() {
            return ctx.irCatalogo();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](10, " Ver catalogo ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](11, ListadoProductosComponent_a_11_Template, 2, 0, "a", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](13, ListadoProductosComponent_img_13_Template, 1, 2, "img", 7)(14, ListadoProductosComponent_div_14_Template, 3, 0, "div", 8)(15, ListadoProductosComponent_div_15_Template, 5, 2, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](16, "section", 10)(17, "article")(18, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19, "Mision");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "article")(23, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24, "Vision");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](27, ListadoProductosComponent_article_27_Template, 7, 2, "article", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](28, ListadoProductosComponent_section_28_Template, 7, 1, "section", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](29, "section", 13)(30, "div")(31, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](32, "Catalogo");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](34, "Productos de la colmena");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "div", 14)(36, "input", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ListadoProductosComponent_Template_input_ngModelChange_36_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.busqueda, $event) || (ctx.busqueda = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "select", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ListadoProductosComponent_Template_select_ngModelChange_37_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.categoria, $event) || (ctx.categoria = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](38, "option", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](39, "Todas las categorias");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](40, ListadoProductosComponent_option_40_Template, 2, 2, "option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](41, ListadoProductosComponent_div_41_Template, 2, 1, "div", 19)(42, ListadoProductosComponent_div_42_Template, 2, 1, "div", 20)(43, ListadoProductosComponent_div_43_Template, 2, 0, "div", 21)(44, ListadoProductosComponent_section_44_Template, 2, 1, "section", 22)(45, ListadoProductosComponent_p_45_Template, 2, 0, "p", 23);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"]((ctx.configuracion == null ? null : ctx.configuracion.nombre_empresa) || "DulceMiel");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"]((ctx.configuracion == null ? null : ctx.configuracion.descripcion_inicio) || "Miel pura, derivados apicolas y productos naturales para tu mesa.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.isLoggedIn);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.slideActivo == null ? null : ctx.slideActivo.imagen_url);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !(ctx.slideActivo == null ? null : ctx.slideActivo.imagen_url));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.slideActivo);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx.configuracion == null ? null : ctx.configuracion.mision);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx.configuracion == null ? null : ctx.configuracion.vision);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.promociones.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.carrusel.length > 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.busqueda);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.categoria);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.categorias);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.error);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.mensaje);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.productosFiltrados.length === 0);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_5__.CurrencyPipe],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  color: #342410;\n}\n\n.hero[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(280px, 0.9fr) minmax(320px, 1.1fr);\n  gap: 2rem;\n  align-items: center;\n  min-height: 78vh;\n  padding: 3rem clamp(1rem, 5vw, 5rem) 2rem;\n  background: #fff5d8;\n}\n\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0.5rem 0 1rem;\n  font-size: clamp(3rem, 7vw, 6.4rem);\n  line-height: 0.95;\n  color: #3a260d;\n}\n\n.hero-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 620px;\n  color: #624b27;\n  font-size: 1.18rem;\n}\n\n.eyebrow[_ngcontent-%COMP%] {\n  color: #1f6b4d;\n  font-weight: 800;\n  letter-spacing: 0;\n  text-transform: uppercase;\n}\n\n.hero-actions[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  background: #d99a16;\n  border-color: #d99a16;\n  color: #221606;\n  font-weight: 700;\n}\n\n.hero-media[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 480px;\n  overflow: hidden;\n  border-radius: 8px;\n  background: #f2c553;\n  box-shadow: 0 24px 60px rgba(67, 45, 8, 0.18);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n\n\n\n\n\n\n.hero-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  object-position: center;\n  display: block;\n  background: #f2c553;\n  image-rendering: auto;\n}\n\n\n\n\n\n\n\n.product-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.honey-placeholder[_ngcontent-%COMP%], .image-fallback[_ngcontent-%COMP%] {\n  display: grid;\n  width: 100%;\n  height: 100%;\n  min-height: inherit;\n  place-items: center;\n  background: #1f6b4d;\n  color: #fff9e7;\n  font-size: 2rem;\n  font-weight: 900;\n}\n\n.slide-caption[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 1rem;\n  bottom: 1rem;\n  left: 1rem;\n  display: grid;\n  gap: 0.2rem;\n  padding: 1rem;\n  border-radius: 8px;\n  background: rgba(42, 28, 7, 0.78);\n  color: #fff8e7;\n}\n\n.story-band[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1px;\n  background: #e4d6b9;\n}\n\n.story-band[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n  min-height: 180px;\n  padding: 2rem;\n  background: #fffaf0;\n}\n\n.story-band[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .tag[_ngcontent-%COMP%] {\n  color: #1f6b4d;\n  font-weight: 800;\n}\n\n.story-band[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.65rem 0 0;\n  color: #5d492a;\n}\n\n.carousel-strip[_ngcontent-%COMP%], .catalog-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 1rem;\n  align-items: center;\n  padding: 2rem clamp(1rem, 5vw, 5rem);\n}\n\n.carousel-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  overflow-x: auto;\n}\n\n.thumb[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 72px 150px;\n  gap: 0.75rem;\n  align-items: center;\n  min-width: 240px;\n  padding: 0.5rem;\n  border: 1px solid rgba(73, 53, 20, 0.16);\n  border-radius: 8px;\n  background: #fff;\n  color: #3a260d;\n  text-align: left;\n}\n\n.thumb.active[_ngcontent-%COMP%] {\n  border-color: #d99a16;\n  box-shadow: 0 0 0 3px rgba(217, 154, 22, 0.16);\n}\n\n.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 56px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n\n.round-btn[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border: 0;\n  border-radius: 50%;\n  background: #1f6b4d;\n  color: #fff;\n  font-size: 1.6rem;\n}\n\n.catalog-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0;\n  font-size: 2.1rem;\n}\n\n.filters[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(220px, 1fr) 210px;\n  gap: 0.75rem;\n}\n\n.filters[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n  background-image: none;\n}\n\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 1rem;\n  padding: 0 clamp(1rem, 5vw, 5rem) 4rem;\n}\n\n.product-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border: 1px solid rgba(73, 53, 20, 0.12);\n  border-radius: 8px;\n  background: #fff;\n  box-shadow: 0 10px 26px rgba(73, 53, 20, 0.08);\n}\n\n.product-card.low-stock[_ngcontent-%COMP%] {\n  border-color: #d96c16;\n  box-shadow: 0 12px 30px rgba(217, 108, 22, 0.18);\n}\n\n.product-image[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 4/3;\n  background: #f7e7b7;\n}\n\n.stock-alert[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  left: 0.75rem;\n  padding: 0.35rem 0.6rem;\n  border-radius: 999px;\n  background: #b93815;\n  color: #fff;\n  font-size: 0.78rem;\n  font-weight: 800;\n}\n\n.product-body[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n\n.product-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0.55rem 0 0.4rem;\n  font-size: 1.18rem;\n}\n\n.product-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  min-height: 3rem;\n  color: #6a5838;\n}\n\n.meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  align-items: center;\n  margin-bottom: 1rem;\n}\n\n.stock-low-text[_ngcontent-%COMP%] {\n  color: #b93815;\n  font-weight: 800;\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  padding: 2rem;\n  text-align: center;\n  color: #6a5838;\n}\n\n@media (max-width: 900px) {\n  .hero[_ngcontent-%COMP%], .story-band[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .hero-media[_ngcontent-%COMP%] {\n    min-height: 340px;\n  }\n  .catalog-header[_ngcontent-%COMP%] {\n    align-items: stretch;\n    flex-direction: column;\n  }\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbW9kdWxlcy9wcm9kdWN0b3MvbGlzdGFkby1wcm9kdWN0b3MvbGlzdGFkby1wcm9kdWN0b3MuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxjQUFBO0VBQ0EsY0FBQTtBQUNGOztBQUVBO0VBQ0UsYUFBQTtFQUNBLGdFQUFBO0VBQ0EsU0FBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSx5Q0FBQTtFQUNBLG1CQUFBO0FBQ0Y7O0FBRUE7RUFDRSxxQkFBQTtFQUNBLG1DQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0FBQ0Y7O0FBRUE7RUFDRSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtBQUNGOztBQUVBO0VBQ0UsY0FBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSx5QkFBQTtBQUNGOztBQUVBOztFQUVFLGFBQUE7RUFDQSxZQUFBO0VBQ0EsZUFBQTtBQUNGOztBQUVBO0VBQ0UsbUJBQUE7RUFDQSxxQkFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQUNGOztBQUVBO0VBQ0Usa0JBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLDZDQUFBO0VBRUEsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7QUFBRjs7QUFHQSw4QkFBQTtBQUNBLCtCQUFBO0FBQ0EsOEJBQUE7QUFFQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUVBLHFCQUFBO0FBRkY7O0FBS0EsOEJBQUE7QUFDQSwwQkFBQTtBQUNBLDhCQUFBO0FBRUE7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtBQUhGOztBQU1BOztFQUVFLGFBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFIRjs7QUFNQTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxVQUFBO0VBQ0EsYUFBQTtFQUNBLFdBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQ0FBQTtFQUNBLGNBQUE7QUFIRjs7QUFNQTtFQUNFLGFBQUE7RUFDQSxxQ0FBQTtFQUNBLFFBQUE7RUFDQSxtQkFBQTtBQUhGOztBQU1BO0VBQ0UsaUJBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7QUFIRjs7QUFNQTs7RUFFRSxjQUFBO0VBQ0EsZ0JBQUE7QUFIRjs7QUFNQTtFQUNFLG1CQUFBO0VBQ0EsY0FBQTtBQUhGOztBQU1BOztFQUVFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtFQUNBLG9DQUFBO0FBSEY7O0FBTUE7RUFDRSxhQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0FBSEY7O0FBTUE7RUFDRSxhQUFBO0VBQ0EsaUNBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSx3Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7QUFIRjs7QUFNQTtFQUNFLHFCQUFBO0VBQ0EsOENBQUE7QUFIRjs7QUFNQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQUhGOztBQU1BO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxTQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLFdBQUE7RUFDQSxpQkFBQTtBQUhGOztBQU1BO0VBQ0Usa0JBQUE7RUFDQSxpQkFBQTtBQUhGOztBQU1BO0VBQ0UsYUFBQTtFQUNBLCtDQUFBO0VBQ0EsWUFBQTtBQUhGOztBQU1BO0VBQ0Usc0JBQUE7QUFIRjs7QUFNQTtFQUNFLGFBQUE7RUFDQSw0REFBQTtFQUNBLFNBQUE7RUFDQSxzQ0FBQTtBQUhGOztBQU1BO0VBQ0UsZ0JBQUE7RUFDQSx3Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSw4Q0FBQTtBQUhGOztBQU1BO0VBQ0UscUJBQUE7RUFDQSxnREFBQTtBQUhGOztBQU1BO0VBQ0Usa0JBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FBSEY7O0FBTUE7RUFDRSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFIRjs7QUFNQTtFQUNFLGFBQUE7QUFIRjs7QUFNQTtFQUNFLHdCQUFBO0VBQ0Esa0JBQUE7QUFIRjs7QUFNQTtFQUNFLGdCQUFBO0VBQ0EsY0FBQTtBQUhGOztBQU1BO0VBQ0UsYUFBQTtFQUNBLDhCQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7QUFIRjs7QUFNQTtFQUNFLGNBQUE7RUFDQSxnQkFBQTtBQUhGOztBQU1BO0VBQ0UsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsY0FBQTtBQUhGOztBQU1BO0VBRUU7O0lBRUUsMEJBQUE7RUFKRjtFQU9BO0lBQ0UsaUJBQUE7RUFMRjtFQVFBO0lBQ0Usb0JBQUE7SUFDQSxzQkFBQTtFQU5GO0VBU0E7SUFDRSwwQkFBQTtFQVBGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBjb2xvcjogIzM0MjQxMDtcbn1cblxuLmhlcm8ge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IG1pbm1heCgyODBweCwgMC45ZnIpIG1pbm1heCgzMjBweCwgMS4xZnIpO1xuICBnYXA6IDJyZW07XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1pbi1oZWlnaHQ6IDc4dmg7XG4gIHBhZGRpbmc6IDNyZW0gY2xhbXAoMXJlbSwgNXZ3LCA1cmVtKSAycmVtO1xuICBiYWNrZ3JvdW5kOiAjZmZmNWQ4O1xufVxuXG4uaGVyby1jb3B5IGgxIHtcbiAgbWFyZ2luOiAwLjVyZW0gMCAxcmVtO1xuICBmb250LXNpemU6IGNsYW1wKDNyZW0sIDd2dywgNi40cmVtKTtcbiAgbGluZS1oZWlnaHQ6IDAuOTU7XG4gIGNvbG9yOiAjM2EyNjBkO1xufVxuXG4uaGVyby1jb3B5IHAge1xuICBtYXgtd2lkdGg6IDYyMHB4O1xuICBjb2xvcjogIzYyNGIyNztcbiAgZm9udC1zaXplOiAxLjE4cmVtO1xufVxuXG4uZXllYnJvdyB7XG4gIGNvbG9yOiAjMWY2YjRkO1xuICBmb250LXdlaWdodDogODAwO1xuICBsZXR0ZXItc3BhY2luZzogMDtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbn1cblxuLmhlcm8tYWN0aW9ucyxcbi5hY3Rpb25zIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiAwLjc1cmVtO1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5idG4tcHJpbWFyeSB7XG4gIGJhY2tncm91bmQ6ICNkOTlhMTY7XG4gIGJvcmRlci1jb2xvcjogI2Q5OWExNjtcbiAgY29sb3I6ICMyMjE2MDY7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi5oZXJvLW1lZGlhIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBtaW4taGVpZ2h0OiA0ODBweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBiYWNrZ3JvdW5kOiAjZjJjNTUzO1xuICBib3gtc2hhZG93OiAwIDI0cHggNjBweCByZ2JhKDY3LCA0NSwgOCwgMC4xOCk7XG5cbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbi8qIElNQUdFTiBQUklOQ0lQQUwgQ09SUkVHSURBICovXG4vKiA9PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5cbi5oZXJvLW1lZGlhIGltZyB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIG9iamVjdC1maXQ6IGNvbnRhaW47XG4gIG9iamVjdC1wb3NpdGlvbjogY2VudGVyO1xuICBkaXNwbGF5OiBibG9jaztcbiAgYmFja2dyb3VuZDogI2YyYzU1MztcblxuICBpbWFnZS1yZW5kZXJpbmc6IGF1dG87XG59XG5cbi8qID09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbi8qIElNQUdFTkVTIERFIFBST0RVQ1RPUyAqL1xuLyogPT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG4ucHJvZHVjdC1pbWFnZSBpbWcge1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5ob25leS1wbGFjZWhvbGRlcixcbi5pbWFnZS1mYWxsYmFjayB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIG1pbi1oZWlnaHQ6IGluaGVyaXQ7XG4gIHBsYWNlLWl0ZW1zOiBjZW50ZXI7XG4gIGJhY2tncm91bmQ6ICMxZjZiNGQ7XG4gIGNvbG9yOiAjZmZmOWU3O1xuICBmb250LXNpemU6IDJyZW07XG4gIGZvbnQtd2VpZ2h0OiA5MDA7XG59XG5cbi5zbGlkZS1jYXB0aW9uIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICByaWdodDogMXJlbTtcbiAgYm90dG9tOiAxcmVtO1xuICBsZWZ0OiAxcmVtO1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDAuMnJlbTtcbiAgcGFkZGluZzogMXJlbTtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDQyLCAyOCwgNywgMC43OCk7XG4gIGNvbG9yOiAjZmZmOGU3O1xufVxuXG4uc3RvcnktYmFuZCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDMsIDFmcik7XG4gIGdhcDogMXB4O1xuICBiYWNrZ3JvdW5kOiAjZTRkNmI5O1xufVxuXG4uc3RvcnktYmFuZCBhcnRpY2xlIHtcbiAgbWluLWhlaWdodDogMTgwcHg7XG4gIHBhZGRpbmc6IDJyZW07XG4gIGJhY2tncm91bmQ6ICNmZmZhZjA7XG59XG5cbi5zdG9yeS1iYW5kIHNwYW4sXG4udGFnIHtcbiAgY29sb3I6ICMxZjZiNGQ7XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG59XG5cbi5zdG9yeS1iYW5kIHAge1xuICBtYXJnaW46IDAuNjVyZW0gMCAwO1xuICBjb2xvcjogIzVkNDkyYTtcbn1cblxuLmNhcm91c2VsLXN0cmlwLFxuLmNhdGFsb2ctaGVhZGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDFyZW07XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDJyZW0gY2xhbXAoMXJlbSwgNXZ3LCA1cmVtKTtcbn1cblxuLmNhcm91c2VsLXRyYWNrIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiAwLjc1cmVtO1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuXG4udGh1bWIge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDcycHggMTUwcHg7XG4gIGdhcDogMC43NXJlbTtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWluLXdpZHRoOiAyNDBweDtcbiAgcGFkZGluZzogMC41cmVtO1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDczLCA1MywgMjAsIDAuMTYpO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGNvbG9yOiAjM2EyNjBkO1xuICB0ZXh0LWFsaWduOiBsZWZ0O1xufVxuXG4udGh1bWIuYWN0aXZlIHtcbiAgYm9yZGVyLWNvbG9yOiAjZDk5YTE2O1xuICBib3gtc2hhZG93OiAwIDAgMCAzcHggcmdiYSgyMTcsIDE1NCwgMjIsIDAuMTYpO1xufVxuXG4udGh1bWIgaW1nIHtcbiAgd2lkdGg6IDcycHg7XG4gIGhlaWdodDogNTZweDtcbiAgb2JqZWN0LWZpdDogY292ZXI7XG4gIGJvcmRlci1yYWRpdXM6IDZweDtcbn1cblxuLnJvdW5kLWJ0biB7XG4gIHdpZHRoOiA0MnB4O1xuICBoZWlnaHQ6IDQycHg7XG4gIGJvcmRlcjogMDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBiYWNrZ3JvdW5kOiAjMWY2YjRkO1xuICBjb2xvcjogI2ZmZjtcbiAgZm9udC1zaXplOiAxLjZyZW07XG59XG5cbi5jYXRhbG9nLWhlYWRlciBoMiB7XG4gIG1hcmdpbjogMC4ycmVtIDAgMDtcbiAgZm9udC1zaXplOiAyLjFyZW07XG59XG5cbi5maWx0ZXJzIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMjIwcHgsIDFmcikgMjEwcHg7XG4gIGdhcDogMC43NXJlbTtcbn1cblxuLmZpbHRlcnMgLmZvcm0tc2VsZWN0IHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbm9uZTtcbn1cblxuLnByb2R1Y3QtZ3JpZCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KGF1dG8tZmlsbCwgbWlubWF4KDI2MHB4LCAxZnIpKTtcbiAgZ2FwOiAxcmVtO1xuICBwYWRkaW5nOiAwIGNsYW1wKDFyZW0sIDV2dywgNXJlbSkgNHJlbTtcbn1cblxuLnByb2R1Y3QtY2FyZCB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoNzMsIDUzLCAyMCwgMC4xMik7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm94LXNoYWRvdzogMCAxMHB4IDI2cHggcmdiYSg3MywgNTMsIDIwLCAwLjA4KTtcbn1cblxuLnByb2R1Y3QtY2FyZC5sb3ctc3RvY2sge1xuICBib3JkZXItY29sb3I6ICNkOTZjMTY7XG4gIGJveC1zaGFkb3c6IDAgMTJweCAzMHB4IHJnYmEoMjE3LCAxMDgsIDIyLCAwLjE4KTtcbn1cblxuLnByb2R1Y3QtaW1hZ2Uge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGFzcGVjdC1yYXRpbzogNCAvIDM7XG4gIGJhY2tncm91bmQ6ICNmN2U3Yjc7XG59XG5cbi5zdG9jay1hbGVydCB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAwLjc1cmVtO1xuICBsZWZ0OiAwLjc1cmVtO1xuICBwYWRkaW5nOiAwLjM1cmVtIDAuNnJlbTtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIGJhY2tncm91bmQ6ICNiOTM4MTU7XG4gIGNvbG9yOiAjZmZmO1xuICBmb250LXNpemU6IDAuNzhyZW07XG4gIGZvbnQtd2VpZ2h0OiA4MDA7XG59XG5cbi5wcm9kdWN0LWJvZHkge1xuICBwYWRkaW5nOiAxcmVtO1xufVxuXG4ucHJvZHVjdC1ib2R5IGgzIHtcbiAgbWFyZ2luOiAwLjU1cmVtIDAgMC40cmVtO1xuICBmb250LXNpemU6IDEuMThyZW07XG59XG5cbi5wcm9kdWN0LWJvZHkgcCB7XG4gIG1pbi1oZWlnaHQ6IDNyZW07XG4gIGNvbG9yOiAjNmE1ODM4O1xufVxuXG4ubWV0YSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgZ2FwOiAwLjc1cmVtO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW4tYm90dG9tOiAxcmVtO1xufVxuXG4uc3RvY2stbG93LXRleHQge1xuICBjb2xvcjogI2I5MzgxNTtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbn1cblxuLmVtcHR5LXN0YXRlIHtcbiAgcGFkZGluZzogMnJlbTtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBjb2xvcjogIzZhNTgzODtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDkwMHB4KSB7XG5cbiAgLmhlcm8sXG4gIC5zdG9yeS1iYW5kIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgfVxuXG4gIC5oZXJvLW1lZGlhIHtcbiAgICBtaW4taGVpZ2h0OiAzNDBweDtcbiAgfVxuXG4gIC5jYXRhbG9nLWhlYWRlciB7XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgfVxuXG4gIC5maWx0ZXJzIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 1808:
/*!***************************************************************!*\
  !*** ./src/app/modules/productos/productos-routing.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductosRoutingModule: () => (/* binding */ ProductosRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _detalle_producto_detalle_producto_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./detalle-producto/detalle-producto.component */ 9842);
/* harmony import */ var _listado_productos_listado_productos_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./listado-productos/listado-productos.component */ 4784);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);





const routes = [{
  path: '',
  children: [{
    path: '',
    component: _listado_productos_listado_productos_component__WEBPACK_IMPORTED_MODULE_1__.ListadoProductosComponent
  }, {
    path: ':id',
    component: _detalle_producto_detalle_producto_component__WEBPACK_IMPORTED_MODULE_0__.DetalleProductoComponent
  }]
}];
class ProductosRoutingModule {
  static {
    this.ɵfac = function ProductosRoutingModule_Factory(t) {
      return new (t || ProductosRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
      type: ProductosRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](ProductosRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
  });
})();

/***/ }),

/***/ 7425:
/*!*******************************************************!*\
  !*** ./src/app/modules/productos/productos.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductosModule: () => (/* binding */ ProductosModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _productos_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./productos-routing.module */ 1808);
/* harmony import */ var _listado_productos_listado_productos_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./listado-productos/listado-productos.component */ 4784);
/* harmony import */ var _detalle_producto_detalle_producto_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./detalle-producto/detalle-producto.component */ 9842);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);






class ProductosModule {
  static {
    this.ɵfac = function ProductosModule_Factory(t) {
      return new (t || ProductosModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
      type: ProductosModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _productos_routing_module__WEBPACK_IMPORTED_MODULE_0__.ProductosRoutingModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ProductosModule, {
    declarations: [_listado_productos_listado_productos_component__WEBPACK_IMPORTED_MODULE_1__.ListadoProductosComponent, _detalle_producto_detalle_producto_component__WEBPACK_IMPORTED_MODULE_2__.DetalleProductoComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _productos_routing_module__WEBPACK_IMPORTED_MODULE_0__.ProductosRoutingModule]
  });
})();

/***/ })

}]);
//# sourceMappingURL=src_app_modules_productos_productos_module_ts.js.map