!(function (n) {
  "use strict";
  "function" == typeof define && define.amd
    ? define(["jquery"], function (e) {
        return n(e, window, document);
      })
    : "object" == typeof exports
    ? (module.exports = function (e, t) {
        return (
          (e = e || window),
          (t =
            t ||
            ("undefined" != typeof window
              ? require("jquery")
              : require("jquery")(e))),
          n(t, e, e.document)
        );
      })
    : n(jQuery, window, document);
})(function (W, F, y, J) {
  "use strict";
  function r(e) {
    return !e || !0 === e || "-" === e;
  }
  function p(e) {
    var t = parseInt(e, 10);
    return !isNaN(t) && isFinite(e) ? t : null;
  }
  function o(e, t) {
    return (
      n[t] || (n[t] = new RegExp(we(t), "g")),
      "string" == typeof e && "." !== t
        ? e.replace(/\./g, "").replace(n[t], ".")
        : e
    );
  }
  function l(e, t, n) {
    var a = "string" == typeof e;
    return (
      !!r(e) ||
      (t && a && (e = o(e, t)),
      n && a && (e = e.replace(f, "")),
      !isNaN(parseFloat(e)) && isFinite(e))
    );
  }
  function a(e, t, n) {
    return (
      !!r(e) ||
      ((r((a = e)) || "string" == typeof a) && !!l(b(e), t, n)) ||
      null
    );
    var a;
  }
  function v(e, t, n, a) {
    var r = [],
      o = 0,
      l = t.length;
    if (a !== J) for (; o < l; o++) e[t[o]][n] && r.push(e[t[o]][n][a]);
    else for (; o < l; o++) r.push(e[t[o]][n]);
    return r;
  }
  function h(e, t) {
    var n,
      a = [];
    t === J ? ((t = 0), (n = e)) : ((n = t), (t = e));
    for (var r = t; r < n; r++) a.push(r);
    return a;
  }
  function S(e) {
    for (var t = [], n = 0, a = e.length; n < a; n++) e[n] && t.push(e[n]);
    return t;
  }
  var g,
    t,
    e,
    L = function (C) {
      (this.$ = function (e, t) {
        return this.api(!0).$(e, t);
      }),
        (this._ = function (e, t) {
          return this.api(!0).rows(e, t).data();
        }),
        (this.api = function (e) {
          return new mt(e ? ot(this[g.iApiIndex]) : this);
        }),
        (this.fnAddData = function (e, t) {
          var n = this.api(!0),
            a =
              W.isArray(e) && (W.isArray(e[0]) || W.isPlainObject(e[0]))
                ? n.rows.add(e)
                : n.row.add(e);
          return (t !== J && !t) || n.draw(), a.flatten().toArray();
        }),
        (this.fnAdjustColumnSizing = function (e) {
          var t = this.api(!0).columns.adjust(),
            n = t.settings()[0],
            a = n.oScroll;
          e === J || e ? t.draw(!1) : ("" === a.sX && "" === a.sY) || Ue(n);
        }),
        (this.fnClearTable = function (e) {
          var t = this.api(!0).clear();
          (e !== J && !e) || t.draw();
        }),
        (this.fnClose = function (e) {
          this.api(!0).row(e).child.hide();
        }),
        (this.fnDeleteRow = function (e, t, n) {
          var a = this.api(!0),
            r = a.rows(e),
            o = r.settings()[0],
            l = o.aoData[r[0][0]];
          return (
            r.remove(), t && t.call(this, o, l), (n !== J && !n) || a.draw(), l
          );
        }),
        (this.fnDestroy = function (e) {
          this.api(!0).destroy(e);
        }),
        (this.fnDraw = function (e) {
          this.api(!0).draw(e);
        }),
        (this.fnFilter = function (e, t, n, a, r, o) {
          var l = this.api(!0);
          null === t || t === J
            ? l.search(e, n, a, o)
            : l.column(t).search(e, n, a, o),
            l.draw();
        }),
        (this.fnGetData = function (e, t) {
          var n = this.api(!0);
          if (e === J) return n.data().toArray();
          var a = e.nodeName ? e.nodeName.toLowerCase() : "";
          return t !== J || "td" == a || "th" == a
            ? n.cell(e, t).data()
            : n.row(e).data() || null;
        }),
        (this.fnGetNodes = function (e) {
          var t = this.api(!0);
          return e !== J
            ? t.row(e).node()
            : t.rows().nodes().flatten().toArray();
        }),
        (this.fnGetPosition = function (e) {
          var t = this.api(!0),
            n = e.nodeName.toUpperCase();
          if ("TR" == n) return t.row(e).index();
          if ("TD" != n && "TH" != n) return null;
          var a = t.cell(e).index();
          return [a.row, a.columnVisible, a.column];
        }),
        (this.fnIsOpen = function (e) {
          return this.api(!0).row(e).child.isShown();
        }),
        (this.fnOpen = function (e, t, n) {
          return this.api(!0).row(e).child(t, n).show().child()[0];
        }),
        (this.fnPageChange = function (e, t) {
          var n = this.api(!0).page(e);
          (t !== J && !t) || n.draw(!1);
        }),
        (this.fnSetColumnVis = function (e, t, n) {
          var a = this.api(!0).column(e).visible(t);
          (n !== J && !n) || a.columns.adjust().draw();
        }),
        (this.fnSettings = function () {
          return ot(this[g.iApiIndex]);
        }),
        (this.fnSort = function (e) {
          this.api(!0).order(e).draw();
        }),
        (this.fnSortListener = function (e, t, n) {
          this.api(!0).order.listener(e, t, n);
        }),
        (this.fnUpdate = function (e, t, n, a, r) {
          var o = this.api(!0);
          return (
            n === J || null === n ? o.row(t).data(e) : o.cell(t, n).data(e),
            (r !== J && !r) || o.columns.adjust(),
            (a !== J && !a) || o.draw(),
            0
          );
        }),
        (this.fnVersionCheck = g.fnVersionCheck);
      var F = this,
        A = C === J,
        R = this.length;
      for (var e in (A && (C = {}),
      (this.oApi = this.internal = g.internal),
      L.ext.internal))
        e && (this[e] = Ht(e));
      return (
        this.each(function () {
          var e = 1 < R ? st({}, C, !0) : C,
            t = 0,
            n = this.getAttribute("id"),
            a = !1,
            r = L.defaults,
            o = W(this);
          if ("table" == this.nodeName.toLowerCase()) {
            j(r),
              B(r.column),
              P(r, r, !0),
              P(r.column, r.column, !0),
              P(r, W.extend(e, o.data()));
            var l = L.settings;
            for (t = 0, D = l.length; t < D; t++) {
              var i = l[t];
              if (
                i.nTable == this ||
                i.nTHead.parentNode == this ||
                (i.nTFoot && i.nTFoot.parentNode == this)
              ) {
                var s = e.bRetrieve !== J ? e.bRetrieve : r.bRetrieve,
                  u = e.bDestroy !== J ? e.bDestroy : r.bDestroy;
                if (A || s) return i.oInstance;
                if (u) {
                  i.oInstance.fnDestroy();
                  break;
                }
                return void lt(i, 0, "Cannot reinitialise DataTable", 3);
              }
              if (i.sTableId == this.id) {
                l.splice(t, 1);
                break;
              }
            }
            (null !== n && "" !== n) ||
              ((n = "DataTables_Table_" + L.ext._unique++), (this.id = n));
            var c = W.extend(!0, {}, L.models.oSettings, {
              sDestroyWidth: o[0].style.width,
              sInstance: n,
              sTableId: n,
            });
            (c.nTable = this),
              (c.oApi = F.internal),
              (c.oInit = e),
              l.push(c),
              (c.oInstance = 1 === F.length ? F : o.dataTable()),
              j(e),
              e.oLanguage && k(e.oLanguage),
              e.aLengthMenu &&
                !e.iDisplayLength &&
                (e.iDisplayLength = W.isArray(e.aLengthMenu[0])
                  ? e.aLengthMenu[0][0]
                  : e.aLengthMenu[0]),
              (e = st(W.extend(!0, {}, r), e)),
              it(c.oFeatures, e, [
                "bPaginate",
                "bLengthChange",
                "bFilter",
                "bSort",
                "bSortMulti",
                "bInfo",
                "bProcessing",
                "bAutoWidth",
                "bSortClasses",
                "bServerSide",
                "bDeferRender",
              ]),
              it(c, e, [
                "asStripeClasses",
                "ajax",
                "fnServerData",
                "fnFormatNumber",
                "sServerMethod",
                "aaSorting",
                "aaSortingFixed",
                "aLengthMenu",
                "sPaginationType",
                "sAjaxSource",
                "sAjaxDataProp",
                "iStateDuration",
                "sDom",
                "bSortCellsTop",
                "iTabIndex",
                "fnStateLoadCallback",
                "fnStateSaveCallback",
                "renderer",
                "searchDelay",
                "rowId",
                ["iCookieDuration", "iStateDuration"],
                ["oSearch", "oPreviousSearch"],
                ["aoSearchCols", "aoPreSearchCols"],
                ["iDisplayLength", "_iDisplayLength"],
                ["bJQueryUI", "bJUI"],
              ]),
              it(c.oScroll, e, [
                ["sScrollX", "sX"],
                ["sScrollXInner", "sXInner"],
                ["sScrollY", "sY"],
                ["bScrollCollapse", "bCollapse"],
              ]),
              it(c.oLanguage, e, "fnInfoCallback"),
              ct(c, "aoDrawCallback", e.fnDrawCallback, "user"),
              ct(c, "aoServerParams", e.fnServerParams, "user"),
              ct(c, "aoStateSaveParams", e.fnStateSaveParams, "user"),
              ct(c, "aoStateLoadParams", e.fnStateLoadParams, "user"),
              ct(c, "aoStateLoaded", e.fnStateLoaded, "user"),
              ct(c, "aoRowCallback", e.fnRowCallback, "user"),
              ct(c, "aoRowCreatedCallback", e.fnCreatedRow, "user"),
              ct(c, "aoHeaderCallback", e.fnHeaderCallback, "user"),
              ct(c, "aoFooterCallback", e.fnFooterCallback, "user"),
              ct(c, "aoInitComplete", e.fnInitComplete, "user"),
              ct(c, "aoPreDrawCallback", e.fnPreDrawCallback, "user"),
              (c.rowIdFn = Y(e.rowId)),
              O(c);
            var d,
              f = c.oClasses;
            e.bJQueryUI
              ? (W.extend(f, L.ext.oJUIClasses, e.oClasses),
                e.sDom === r.sDom &&
                  "lfrtip" === r.sDom &&
                  (c.sDom = '<"H"lfr>t<"F"ip>'),
                c.renderer
                  ? W.isPlainObject(c.renderer) &&
                    !c.renderer.header &&
                    (c.renderer.header = "jqueryui")
                  : (c.renderer = "jqueryui"))
              : W.extend(f, L.ext.classes, e.oClasses),
              o.addClass(f.sTable),
              c.iInitDisplayStart === J &&
                ((c.iInitDisplayStart = e.iDisplayStart),
                (c._iDisplayStart = e.iDisplayStart)),
              null !== e.iDeferLoading &&
                ((c.bDeferLoading = !0),
                (d = W.isArray(e.iDeferLoading)),
                (c._iRecordsDisplay = d ? e.iDeferLoading[0] : e.iDeferLoading),
                (c._iRecordsTotal = d ? e.iDeferLoading[1] : e.iDeferLoading));
            var p = c.oLanguage;
            W.extend(!0, p, e.oLanguage),
              "" !== p.sUrl &&
                (W.ajax({
                  dataType: "json",
                  url: p.sUrl,
                  success: function (e) {
                    k(e), P(r.oLanguage, e), W.extend(!0, p, e), Pe(c);
                  },
                  error: function () {
                    Pe(c);
                  },
                }),
                (a = !0)),
              null === e.asStripeClasses &&
                (c.asStripeClasses = [f.sStripeOdd, f.sStripeEven]);
            var h = c.asStripeClasses,
              g = o.children("tbody").find("tr").eq(0);
            -1 !==
              W.inArray(
                !0,
                W.map(h, function (e, t) {
                  return g.hasClass(e);
                })
              ) &&
              (W("tbody tr", this).removeClass(h.join(" ")),
              (c.asDestroyStripes = h.slice()));
            var b,
              m,
              y = [],
              v = this.getElementsByTagName("thead");
            if (
              (0 !== v.length && (ce(c.aoHeader, v[0]), (y = de(c))),
              null === e.aoColumns)
            )
              for (b = [], t = 0, D = y.length; t < D; t++) b.push(null);
            else b = e.aoColumns;
            for (t = 0, D = b.length; t < D; t++) N(c, y ? y[t] : null);
            E(c, e.aoColumnDefs, b, function (e, t) {
              H(c, e, t);
            }),
              g.length &&
                ((m = function (e, t) {
                  return null !== e.getAttribute("data-" + t) ? t : null;
                }),
                W(g[0])
                  .children("th, td")
                  .each(function (e, t) {
                    var n,
                      a,
                      r = c.aoColumns[e];
                    r.mData === e &&
                      ((n = m(t, "sort") || m(t, "order")),
                      (a = m(t, "filter") || m(t, "search")),
                      (null === n && null === a) ||
                        ((r.mData = {
                          _: e + ".display",
                          sort: null !== n ? e + ".@data-" + n : J,
                          type: null !== n ? e + ".@data-" + n : J,
                          filter: null !== a ? e + ".@data-" + a : J,
                        }),
                        H(c, e)));
                  }));
            var S = c.oFeatures;
            if (
              (e.bStateSave &&
                ((S.bStateSave = !0),
                rt(c),
                ct(c, "aoDrawCallback", at, "state_save")),
              e.aaSorting === J)
            )
              for (var x = c.aaSorting, t = 0, D = x.length; t < D; t++)
                x[t][1] = c.aoColumns[t].asSorting[0];
            tt(c),
              S.bSort &&
                ct(c, "aoDrawCallback", function () {
                  var e, n;
                  c.bSorted &&
                    ((e = Ye(c)),
                    (n = {}),
                    W.each(e, function (e, t) {
                      n[t.src] = t.dir;
                    }),
                    dt(c, null, "order", [c, e, n]),
                    Qe(c));
                }),
              ct(
                c,
                "aoDrawCallback",
                function () {
                  (c.bSorted || "ssp" === ht(c) || S.bDeferRender) && tt(c);
                },
                "sc"
              );
            var w = o.children("caption").each(function () {
                this._captionSide = o.css("caption-side");
              }),
              I = o.children("thead");
            0 === I.length && (I = W("<thead/>").appendTo(this)),
              (c.nTHead = I[0]);
            var _ = o.children("tbody");
            0 === _.length && (_ = W("<tbody/>").appendTo(this)),
              (c.nTBody = _[0]);
            var T = o.children("tfoot");
            if (
              (0 === T.length &&
                0 < w.length &&
                ("" !== c.oScroll.sX || "" !== c.oScroll.sY) &&
                (T = W("<tfoot/>").appendTo(this)),
              0 === T.length || 0 === T.children().length
                ? o.addClass(f.sNoFooter)
                : 0 < T.length && ((c.nTFoot = T[0]), ce(c.aoFooter, c.nTFoot)),
              e.aaData)
            )
              for (t = 0; t < e.aaData.length; t++) M(c, e.aaData[t]);
            else
              (!c.bDeferLoading && "dom" != ht(c)) ||
                U(c, W(c.nTBody).children("tr"));
            (c.aiDisplay = c.aiDisplayMaster.slice()),
              !(c.bInitialised = !0) === a && Pe(c);
          } else lt(null, 0, "Non-table node initialisation (" + this.nodeName + ")", 2);
        }),
        (F = null),
        this
      );
    },
    n = {},
    i = /[\r\n]/g,
    s = /<.*?>/g,
    u = /^[\w\+\-]/,
    c = /[\w\+\-]$/,
    d = new RegExp(
      "(\\" +
        [
          "/",
          ".",
          "*",
          "+",
          "?",
          "|",
          "(",
          ")",
          "[",
          "]",
          "{",
          "}",
          "\\",
          "$",
          "^",
          "-",
        ].join("|\\") +
        ")",
      "g"
    ),
    f = /[',$£€¥%\u2009\u202F\u20BD\u20a9\u20BArfk]/gi,
    z = function (e, t, n) {
      var a = [],
        r = 0,
        o = e.length;
      if (n !== J) for (; r < o; r++) e[r] && e[r][t] && a.push(e[r][t][n]);
      else for (; r < o; r++) e[r] && a.push(e[r][t]);
      return a;
    },
    b = function (e) {
      return e.replace(s, "");
    },
    m = function (e) {
      var t,
        n,
        a,
        r = [],
        o = e.length,
        l = 0;
      e: for (n = 0; n < o; n++) {
        for (t = e[n], a = 0; a < l; a++) if (r[a] === t) continue e;
        r.push(t), l++;
      }
      return r;
    };
  function x(n) {
    var a,
      r,
      o = {};
    W.each(n, function (e, t) {
      (a = e.match(/^([^A-Z]+?)([A-Z])/)) &&
        -1 !== "a aa ai ao as b fn i m o s ".indexOf(a[1] + " ") &&
        ((r = e.replace(a[0], a[2].toLowerCase())),
        (o[r] = e),
        "o" === a[1] && x(n[e]));
    }),
      (n._hungarianMap = o);
  }
  function P(n, a, r) {
    var o;
    n._hungarianMap || x(n),
      W.each(a, function (e, t) {
        (o = n._hungarianMap[e]) === J ||
          (!r && a[o] !== J) ||
          ("o" === o.charAt(0)
            ? (a[o] || (a[o] = {}), W.extend(!0, a[o], a[e]), P(n[o], a[o], r))
            : (a[o] = a[e]));
      });
  }
  function k(e) {
    var t = L.defaults.oLanguage,
      n = e.sZeroRecords;
    !e.sEmptyTable &&
      n &&
      "No data available in table" === t.sEmptyTable &&
      it(e, e, "sZeroRecords", "sEmptyTable"),
      !e.sLoadingRecords &&
        n &&
        "Loading..." === t.sLoadingRecords &&
        it(e, e, "sZeroRecords", "sLoadingRecords"),
      e.sInfoThousands && (e.sThousands = e.sInfoThousands);
    var a = e.sDecimal;
    a && Ot(a);
  }
  L.util = {
    throttle: function (a, e) {
      var r,
        o,
        l = e !== J ? e : 200;
      return function () {
        var e = this,
          t = +new Date(),
          n = arguments;
        r && t < r + l
          ? (clearTimeout(o),
            (o = setTimeout(function () {
              (r = J), a.apply(e, n);
            }, l)))
          : ((r = t), a.apply(e, n));
      };
    },
    escapeRegex: function (e) {
      return e.replace(d, "\\$1");
    },
  };
  var D = function (e, t, n) {
    e[t] !== J && (e[n] = e[t]);
  };
  function j(e) {
    D(e, "ordering", "bSort"),
      D(e, "orderMulti", "bSortMulti"),
      D(e, "orderClasses", "bSortClasses"),
      D(e, "orderCellsTop", "bSortCellsTop"),
      D(e, "order", "aaSorting"),
      D(e, "orderFixed", "aaSortingFixed"),
      D(e, "paging", "bPaginate"),
      D(e, "pagingType", "sPaginationType"),
      D(e, "pageLength", "iDisplayLength"),
      D(e, "searching", "bFilter"),
      "boolean" == typeof e.sScrollX && (e.sScrollX = e.sScrollX ? "100%" : ""),
      "boolean" == typeof e.scrollX && (e.scrollX = e.scrollX ? "100%" : "");
    var t = e.aoSearchCols;
    if (t)
      for (var n = 0, a = t.length; n < a; n++)
        t[n] && P(L.models.oSearch, t[n]);
  }
  function B(e) {
    D(e, "orderable", "bSortable"),
      D(e, "orderData", "aDataSort"),
      D(e, "orderSequence", "asSorting"),
      D(e, "orderDataType", "sortDataType");
    var t = e.aDataSort;
    t && !W.isArray(t) && (e.aDataSort = [t]);
  }
  function O(e) {
    var t, n, a, r;
    L.__browser ||
      ((t = {}),
      (L.__browser = t),
      (r = (a = (n = W("<div/>")
        .css({
          position: "fixed",
          top: 0,
          left: 0,
          height: 1,
          width: 1,
          overflow: "hidden",
        })
        .append(
          W("<div/>")
            .css({
              position: "absolute",
              top: 1,
              left: 1,
              width: 100,
              overflow: "scroll",
            })
            .append(W("<div/>").css({ width: "100%", height: 10 }))
        )
        .appendTo("body")).children()).children()),
      (t.barWidth = a[0].offsetWidth - a[0].clientWidth),
      (t.bScrollOversize =
        100 === r[0].offsetWidth && 100 !== a[0].clientWidth),
      (t.bScrollbarLeft = 1 !== Math.round(r.offset().left)),
      (t.bBounding = !!n[0].getBoundingClientRect().width),
      n.remove()),
      W.extend(e.oBrowser, L.__browser),
      (e.oScroll.iBarWidth = L.__browser.barWidth);
  }
  function w(e, t, n, a, r, o) {
    var l,
      i = a,
      s = !1;
    for (n !== J && ((l = n), (s = !0)); i !== r; )
      e.hasOwnProperty(i) &&
        ((l = s ? t(l, e[i], i, e) : e[i]), (s = !0), (i += o));
    return l;
  }
  function N(e, t) {
    var n = L.defaults.column,
      a = e.aoColumns.length,
      r = W.extend({}, L.models.oColumn, n, {
        nTh: t || y.createElement("th"),
        sTitle: n.sTitle ? n.sTitle : t ? t.innerHTML : "",
        aDataSort: n.aDataSort ? n.aDataSort : [a],
        mData: n.mData ? n.mData : a,
        idx: a,
      });
    e.aoColumns.push(r);
    var o = e.aoPreSearchCols;
    (o[a] = W.extend({}, L.models.oSearch, o[a])), H(e, a, W(t).data());
  }
  function H(e, t, n) {
    var a,
      r = e.aoColumns[t],
      o = e.oClasses,
      l = W(r.nTh);
    r.sWidthOrig ||
      ((r.sWidthOrig = l.attr("width") || null),
      (a = (l.attr("style") || "").match(/width:\s*(\d+[pxem%]+)/)) &&
        (r.sWidthOrig = a[1])),
      n !== J &&
        null !== n &&
        (B(n),
        P(L.defaults.column, n),
        n.mDataProp === J || n.mData || (n.mData = n.mDataProp),
        n.sType && (r._sManualType = n.sType),
        n.className && !n.sClass && (n.sClass = n.className),
        W.extend(r, n),
        it(r, n, "sWidth", "sWidthOrig"),
        n.iDataSort !== J && (r.aDataSort = [n.iDataSort]),
        it(r, n, "aDataSort"));
    function i(e) {
      return "string" == typeof e && -1 !== e.indexOf("@");
    }
    var s = r.mData,
      u = Y(s),
      c = r.mRender ? Y(r.mRender) : null;
    (r._bAttrSrc =
      W.isPlainObject(s) && (i(s.sort) || i(s.type) || i(s.filter))),
      (r._setter = null),
      (r.fnGetData = function (e, t, n) {
        var a = u(e, t, J, n);
        return c && t ? c(a, t, e, n) : a;
      }),
      (r.fnSetData = function (e, t, n) {
        return Z(s)(e, t, n);
      }),
      "number" != typeof s && (e._rowReadObject = !0),
      e.oFeatures.bSort || ((r.bSortable = !1), l.addClass(o.sSortableNone));
    var d = -1 !== W.inArray("asc", r.asSorting),
      f = -1 !== W.inArray("desc", r.asSorting);
    r.bSortable && (d || f)
      ? d && !f
        ? ((r.sSortingClass = o.sSortableAsc),
          (r.sSortingClassJUI = o.sSortJUIAscAllowed))
        : !d && f
        ? ((r.sSortingClass = o.sSortableDesc),
          (r.sSortingClassJUI = o.sSortJUIDescAllowed))
        : ((r.sSortingClass = o.sSortable), (r.sSortingClassJUI = o.sSortJUI))
      : ((r.sSortingClass = o.sSortableNone), (r.sSortingClassJUI = ""));
  }
  function V(e) {
    if (!1 !== e.oFeatures.bAutoWidth) {
      var t = e.aoColumns;
      ze(e);
      for (var n = 0, a = t.length; n < a; n++)
        t[n].nTh.style.width = t[n].sWidth;
    }
    var r = e.oScroll;
    ("" === r.sY && "" === r.sX) || Ue(e), dt(e, null, "column-sizing", [e]);
  }
  function X(e, t) {
    var n = R(e, "bVisible");
    return "number" == typeof n[t] ? n[t] : null;
  }
  function I(e, t) {
    var n = R(e, "bVisible"),
      a = W.inArray(t, n);
    return -1 !== a ? a : null;
  }
  function A(e) {
    var n = 0;
    return (
      W.each(e.aoColumns, function (e, t) {
        t.bVisible && "none" !== W(t.nTh).css("display") && n++;
      }),
      n
    );
  }
  function R(e, n) {
    var a = [];
    return (
      W.map(e.aoColumns, function (e, t) {
        e[n] && a.push(t);
      }),
      a
    );
  }
  function _(e) {
    for (
      var t,
        n,
        a,
        r,
        o,
        l,
        i,
        s = e.aoColumns,
        u = e.aoData,
        c = L.ext.type.detect,
        d = 0,
        f = s.length;
      d < f;
      d++
    )
      if (((i = []), !(o = s[d]).sType && o._sManualType))
        o.sType = o._sManualType;
      else if (!o.sType) {
        for (t = 0, n = c.length; t < n; t++) {
          for (
            a = 0, r = u.length;
            a < r &&
            (i[a] === J && (i[a] = T(e, a, d, "type")),
            (l = c[t](i[a], e)) || t === c.length - 1) &&
            "html" !== l;
            a++
          );
          if (l) {
            o.sType = l;
            break;
          }
        }
        o.sType || (o.sType = "string");
      }
  }
  function E(e, t, n, a) {
    var r,
      o,
      l,
      i,
      s,
      u,
      c,
      d = e.aoColumns;
    if (t)
      for (r = t.length - 1; 0 <= r; r--) {
        var f = (c = t[r]).targets !== J ? c.targets : c.aTargets;
        for (W.isArray(f) || (f = [f]), l = 0, i = f.length; l < i; l++)
          if ("number" == typeof f[l] && 0 <= f[l]) {
            for (; d.length <= f[l]; ) N(e);
            a(f[l], c);
          } else if ("number" == typeof f[l] && f[l] < 0) a(d.length + f[l], c);
          else if ("string" == typeof f[l])
            for (s = 0, u = d.length; s < u; s++)
              ("_all" != f[l] && !W(d[s].nTh).hasClass(f[l])) || a(s, c);
      }
    if (n) for (r = 0, o = n.length; r < o; r++) a(r, n[r]);
  }
  function M(e, t, n, a) {
    var r = e.aoData.length,
      o = W.extend(!0, {}, L.models.oRow, { src: n ? "dom" : "data", idx: r });
    (o._aData = t), e.aoData.push(o);
    for (var l = e.aoColumns, i = 0, s = l.length; i < s; i++)
      l[i].sType = null;
    e.aiDisplayMaster.push(r);
    var u = e.rowIdFn(t);
    return (
      u !== J && (e.aIds[u] = o),
      (!n && e.oFeatures.bDeferRender) || ae(e, r, n, a),
      r
    );
  }
  function U(n, e) {
    var a;
    return (
      e instanceof W || (e = W(e)),
      e.map(function (e, t) {
        return (a = ne(n, t)), M(n, a.data, t, a.cells);
      })
    );
  }
  function T(e, t, n, a) {
    var r = e.iDraw,
      o = e.aoColumns[n],
      l = e.aoData[t]._aData,
      i = o.sDefaultContent,
      s = o.fnGetData(l, a, { settings: e, row: t, col: n });
    if (s === J)
      return (
        e.iDrawError != r &&
          null === i &&
          (lt(
            e,
            0,
            "Requested unknown parameter " +
              ("function" == typeof o.mData
                ? "{function}"
                : "'" + o.mData + "'") +
              " for row " +
              t +
              ", column " +
              n,
            4
          ),
          (e.iDrawError = r)),
        i
      );
    if ((s !== l && null !== s) || null === i || a === J) {
      if ("function" == typeof s) return s.call(l);
    } else s = i;
    return null === s && "display" == a ? "" : s;
  }
  function C(e, t, n, a) {
    var r = e.aoColumns[n],
      o = e.aoData[t]._aData;
    r.fnSetData(o, a, { settings: e, row: t, col: n });
  }
  var q = /\[.*?\]$/,
    G = /\(\)$/;
  function $(e) {
    return W.map(e.match(/(\\.|[^\.])+/g) || [""], function (e) {
      return e.replace(/\\./g, ".");
    });
  }
  function Y(r) {
    if (W.isPlainObject(r)) {
      var o = {};
      return (
        W.each(r, function (e, t) {
          t && (o[e] = Y(t));
        }),
        function (e, t, n, a) {
          var r = o[t] || o._;
          return r !== J ? r(e, t, n, a) : e;
        }
      );
    }
    if (null === r)
      return function (e) {
        return e;
      };
    if ("function" == typeof r)
      return function (e, t, n, a) {
        return r(e, t, n, a);
      };
    if (
      "string" != typeof r ||
      (-1 === r.indexOf(".") && -1 === r.indexOf("[") && -1 === r.indexOf("("))
    )
      return function (e, t) {
        return e[r];
      };
    var p = function (e, t, n) {
      var a, r, o, l;
      if ("" !== n)
        for (var i = $(n), s = 0, u = i.length; s < u; s++) {
          if (((a = i[s].match(q)), (r = i[s].match(G)), a)) {
            if (
              ((i[s] = i[s].replace(q, "")),
              "" !== i[s] && (e = e[i[s]]),
              (o = []),
              i.splice(0, s + 1),
              (l = i.join(".")),
              W.isArray(e))
            )
              for (var c = 0, d = e.length; c < d; c++) o.push(p(e[c], t, l));
            var f = a[0].substring(1, a[0].length - 1);
            e = "" === f ? o : o.join(f);
            break;
          }
          if (r) (i[s] = i[s].replace(G, "")), (e = e[i[s]]());
          else {
            if (null === e || e[i[s]] === J) return J;
            e = e[i[s]];
          }
        }
      return e;
    };
    return function (e, t) {
      return p(e, t, r);
    };
  }
  function Z(a) {
    if (W.isPlainObject(a)) return Z(a._);
    if (null === a) return function () {};
    if ("function" == typeof a)
      return function (e, t, n) {
        a(e, "set", t, n);
      };
    if (
      "string" != typeof a ||
      (-1 === a.indexOf(".") && -1 === a.indexOf("[") && -1 === a.indexOf("("))
    )
      return function (e, t) {
        e[a] = t;
      };
    var h = function (e, t, n) {
      for (
        var a,
          r,
          o,
          l,
          i,
          s = $(n),
          u = s[s.length - 1],
          c = 0,
          d = s.length - 1;
        c < d;
        c++
      ) {
        if (((r = s[c].match(q)), (o = s[c].match(G)), r)) {
          if (
            ((s[c] = s[c].replace(q, "")),
            (e[s[c]] = []),
            (a = s.slice()).splice(0, c + 1),
            (i = a.join(".")),
            W.isArray(t))
          )
            for (var f = 0, p = t.length; f < p; f++)
              h((l = {}), t[f], i), e[s[c]].push(l);
          else e[s[c]] = t;
          return;
        }
        o && ((s[c] = s[c].replace(G, "")), (e = e[s[c]](t))),
          (null !== e[s[c]] && e[s[c]] !== J) || (e[s[c]] = {}),
          (e = e[s[c]]);
      }
      u.match(G) ? (e = e[u.replace(G, "")](t)) : (e[u.replace(q, "")] = t);
    };
    return function (e, t) {
      return h(e, t, a);
    };
  }
  function Q(e) {
    return z(e.aoData, "_aData");
  }
  function K(e) {
    (e.aoData.length = 0),
      (e.aiDisplayMaster.length = 0),
      (e.aiDisplay.length = 0),
      (e.aIds = {});
  }
  function ee(e, t, n) {
    for (var a = -1, r = 0, o = e.length; r < o; r++)
      e[r] == t ? (a = r) : e[r] > t && e[r]--;
    -1 != a && n === J && e.splice(a, 1);
  }
  function te(n, a, e, t) {
    function r(e, t) {
      for (; e.childNodes.length; ) e.removeChild(e.firstChild);
      e.innerHTML = T(n, a, t, "display");
    }
    var o,
      l,
      i = n.aoData[a];
    if ("dom" !== e && ((e && "auto" !== e) || "dom" !== i.src)) {
      var s = i.anCells;
      if (s)
        if (t !== J) r(s[t], t);
        else for (o = 0, l = s.length; o < l; o++) r(s[o], o);
    } else i._aData = ne(n, i, t, t === J ? J : i._aData).data;
    (i._aSortData = null), (i._aFilterData = null);
    var u = n.aoColumns;
    if (t !== J) u[t].sType = null;
    else {
      for (o = 0, l = u.length; o < l; o++) u[o].sType = null;
      re(n, i);
    }
  }
  function ne(e, t, n, r) {
    var a,
      o,
      l,
      i = [],
      s = t.firstChild,
      u = 0,
      c = e.aoColumns,
      d = e._rowReadObject;
    r = r !== J ? r : d ? {} : [];
    function f(e, t) {
      var n, a;
      "string" != typeof e ||
        (-1 !== (n = e.indexOf("@")) &&
          ((a = e.substring(n + 1)), Z(e)(r, t.getAttribute(a))));
    }
    function p(e) {
      (n !== J && n !== u) ||
        ((o = c[u]),
        (l = W.trim(e.innerHTML)),
        o && o._bAttrSrc
          ? (Z(o.mData._)(r, l),
            f(o.mData.sort, e),
            f(o.mData.type, e),
            f(o.mData.filter, e))
          : d
          ? (o._setter || (o._setter = Z(o.mData)), o._setter(r, l))
          : (r[u] = l)),
        u++;
    }
    if (s)
      for (; s; )
        ("TD" != (a = s.nodeName.toUpperCase()) && "TH" != a) ||
          (p(s), i.push(s)),
          (s = s.nextSibling);
    else for (var h = 0, g = (i = t.anCells).length; h < g; h++) p(i[h]);
    var b,
      m = t.firstChild ? t : t.nTr;
    return (
      !m || ((b = m.getAttribute("id")) && Z(e.rowId)(r, b)),
      { data: r, cells: i }
    );
  }
  function ae(e, t, n, a) {
    var r,
      o,
      l,
      i,
      s,
      u = e.aoData[t],
      c = u._aData,
      d = [];
    if (null === u.nTr) {
      for (
        r = n || y.createElement("tr"),
          u.nTr = r,
          u.anCells = d,
          r._DT_RowIndex = t,
          re(e, u),
          i = 0,
          s = e.aoColumns.length;
        i < s;
        i++
      )
        (l = e.aoColumns[i]),
          ((o = n ? a[i] : y.createElement(l.sCellType))._DT_CellIndex = {
            row: t,
            column: i,
          }),
          d.push(o),
          (n && !l.mRender && l.mData === i) ||
            (W.isPlainObject(l.mData) && l.mData._ === i + ".display") ||
            (o.innerHTML = T(e, t, i, "display")),
          l.sClass && (o.className += " " + l.sClass),
          l.bVisible && !n
            ? r.appendChild(o)
            : !l.bVisible && n && o.parentNode.removeChild(o),
          l.fnCreatedCell &&
            l.fnCreatedCell.call(e.oInstance, o, T(e, t, i), c, t, i);
      dt(e, "aoRowCreatedCallback", null, [r, c, t]);
    }
    u.nTr.setAttribute("role", "row");
  }
  function re(e, t) {
    var n,
      a,
      r = t.nTr,
      o = t._aData;
    r &&
      ((n = e.rowIdFn(o)) && (r.id = n),
      o.DT_RowClass &&
        ((a = o.DT_RowClass.split(" ")),
        (t.__rowc = t.__rowc ? m(t.__rowc.concat(a)) : a),
        W(r).removeClass(t.__rowc.join(" ")).addClass(o.DT_RowClass)),
      o.DT_RowAttr && W(r).attr(o.DT_RowAttr),
      o.DT_RowData && W(r).data(o.DT_RowData));
  }
  function oe(e) {
    var t,
      n,
      a,
      r = e.nTHead,
      o = e.nTFoot,
      l = 0 === W("th, td", r).length,
      i = e.oClasses,
      s = e.aoColumns;
    for (l && (n = W("<tr/>").appendTo(r)), c = 0, d = s.length; c < d; c++)
      (a = s[c]),
        (t = W(a.nTh).addClass(a.sClass)),
        l && t.appendTo(n),
        e.oFeatures.bSort &&
          (t.addClass(a.sSortingClass),
          !1 !== a.bSortable &&
            (t.attr("tabindex", e.iTabIndex).attr("aria-controls", e.sTableId),
            et(e, a.nTh, c))),
        a.sTitle != t[0].innerHTML && t.html(a.sTitle),
        pt(e, "header")(e, t, a, i);
    if (
      (l && ce(e.aoHeader, r),
      W(r).find(">tr").attr("role", "row"),
      W(r).find(">tr>th, >tr>td").addClass(i.sHeaderTH),
      W(o).find(">tr>th, >tr>td").addClass(i.sFooterTH),
      null !== o)
    )
      for (var u = e.aoFooter[0], c = 0, d = u.length; c < d; c++)
        ((a = s[c]).nTf = u[c].cell), a.sClass && W(a.nTf).addClass(a.sClass);
  }
  function le(e, t, n) {
    var a,
      r,
      o,
      l,
      i,
      s,
      u,
      c,
      d,
      f = [],
      p = [],
      h = e.aoColumns.length;
    if (t) {
      for (n === J && (n = !1), a = 0, r = t.length; a < r; a++) {
        for (f[a] = t[a].slice(), f[a].nTr = t[a].nTr, o = h - 1; 0 <= o; o--)
          e.aoColumns[o].bVisible || n || f[a].splice(o, 1);
        p.push([]);
      }
      for (a = 0, r = f.length; a < r; a++) {
        if ((u = f[a].nTr)) for (; (s = u.firstChild); ) u.removeChild(s);
        for (o = 0, l = f[a].length; o < l; o++)
          if (((d = c = 1), p[a][o] === J)) {
            for (
              u.appendChild(f[a][o].cell), p[a][o] = 1;
              f[a + c] !== J && f[a][o].cell == f[a + c][o].cell;

            )
              (p[a + c][o] = 1), c++;
            for (; f[a][o + d] !== J && f[a][o].cell == f[a][o + d].cell; ) {
              for (i = 0; i < c; i++) p[a + i][o + d] = 1;
              d++;
            }
            W(f[a][o].cell).attr("rowspan", c).attr("colspan", d);
          }
      }
    }
  }
  function ie(e) {
    var t = dt(e, "aoPreDrawCallback", "preDraw", [e]);
    if (-1 === W.inArray(!1, t)) {
      var n = [],
        a = 0,
        r = e.asStripeClasses,
        o = r.length,
        l = (e.aoOpenRows.length, e.oLanguage),
        i = e.iInitDisplayStart,
        s = "ssp" == ht(e),
        u = e.aiDisplay;
      (e.bDrawing = !0),
        i !== J &&
          -1 !== i &&
          ((e._iDisplayStart = !s && i >= e.fnRecordsDisplay() ? 0 : i),
          (e.iInitDisplayStart = -1));
      var c = e._iDisplayStart,
        d = e.fnDisplayEnd();
      if (e.bDeferLoading) (e.bDeferLoading = !1), e.iDraw++, Ee(e, !1);
      else if (s) {
        if (!e.bDestroying && !pe(e)) return;
      } else e.iDraw++;
      if (0 !== u.length)
        for (
          var f = s ? 0 : c, p = s ? e.aoData.length : d, h = f;
          h < p;
          h++
        ) {
          var g = u[h],
            b = e.aoData[g];
          null === b.nTr && ae(e, g);
          var m,
            y = b.nTr;
          0 !== o &&
            ((m = r[a % o]),
            b._sRowStripe != m &&
              (W(y).removeClass(b._sRowStripe).addClass(m),
              (b._sRowStripe = m))),
            dt(e, "aoRowCallback", null, [y, b._aData, a, h]),
            n.push(y),
            a++;
        }
      else {
        var v = l.sZeroRecords;
        1 == e.iDraw && "ajax" == ht(e)
          ? (v = l.sLoadingRecords)
          : l.sEmptyTable && 0 === e.fnRecordsTotal() && (v = l.sEmptyTable),
          (n[0] = W("<tr/>", { class: o ? r[0] : "" }).append(
            W("<td />", {
              valign: "top",
              colSpan: A(e),
              class: e.oClasses.sRowEmpty,
            }).html(v)
          )[0]);
      }
      dt(e, "aoHeaderCallback", "header", [
        W(e.nTHead).children("tr")[0],
        Q(e),
        c,
        d,
        u,
      ]),
        dt(e, "aoFooterCallback", "footer", [
          W(e.nTFoot).children("tr")[0],
          Q(e),
          c,
          d,
          u,
        ]);
      var S = W(e.nTBody);
      S.children().detach(),
        S.append(W(n)),
        dt(e, "aoDrawCallback", "draw", [e]),
        (e.bSorted = !1),
        (e.bFiltered = !1),
        (e.bDrawing = !1);
    } else Ee(e, !1);
  }
  function se(e, t) {
    var n = e.oFeatures,
      a = n.bSort,
      r = n.bFilter;
    a && Ze(e),
      r ? ye(e, e.oPreviousSearch) : (e.aiDisplay = e.aiDisplayMaster.slice()),
      !0 !== t && (e._iDisplayStart = 0),
      (e._drawHold = t),
      ie(e),
      (e._drawHold = !1);
  }
  function ue(e) {
    var t = e.oClasses,
      n = W(e.nTable),
      a = W("<div/>").insertBefore(n),
      r = e.oFeatures,
      o = W("<div/>", {
        id: e.sTableId + "_wrapper",
        class: t.sWrapper + (e.nTFoot ? "" : " " + t.sNoFooter),
      });
    (e.nHolding = a[0]),
      (e.nTableWrapper = o[0]),
      (e.nTableReinsertBefore = e.nTable.nextSibling);
    for (
      var l, i, s, u, c, d, f, p, h = e.sDom.split(""), g = 0;
      g < h.length;
      g++
    ) {
      if (((l = null), "<" == (i = h[g]))) {
        if (((s = W("<div/>")[0]), "'" == (u = h[g + 1]) || '"' == u)) {
          for (c = "", d = 2; h[g + d] != u; ) (c += h[g + d]), d++;
          "H" == c ? (c = t.sJUIHeader) : "F" == c && (c = t.sJUIFooter),
            -1 != c.indexOf(".")
              ? ((f = c.split(".")),
                (s.id = f[0].substr(1, f[0].length - 1)),
                (s.className = f[1]))
              : "#" == c.charAt(0)
              ? (s.id = c.substr(1, c.length - 1))
              : (s.className = c),
            (g += d);
        }
        o.append(s), (o = W(s));
      } else if (">" == i) o = o.parent();
      else if ("l" == i && r.bPaginate && r.bLengthChange) l = Be(e);
      else if ("f" == i && r.bFilter) l = me(e);
      else if ("r" == i && r.bProcessing) l = He(e);
      else if ("t" == i) l = Me(e);
      else if ("i" == i && r.bInfo) l = Ae(e);
      else if ("p" == i && r.bPaginate) l = Oe(e);
      else if (0 !== L.ext.feature.length)
        for (var b = L.ext.feature, m = 0, y = b.length; m < y; m++)
          if (i == b[m].cFeature) {
            l = b[m].fnInit(e);
            break;
          }
      l && ((p = e.aanFeatures)[i] || (p[i] = []), p[i].push(l), o.append(l));
    }
    a.replaceWith(o), (e.nHolding = null);
  }
  function ce(e, t) {
    var n,
      a,
      r,
      o,
      l,
      i,
      s,
      u,
      c,
      d,
      f = W(t).children("tr");
    for (e.splice(0, e.length), r = 0, i = f.length; r < i; r++) e.push([]);
    for (r = 0, i = f.length; r < i; r++)
      for (a = (n = f[r]).firstChild; a; ) {
        if (
          "TD" == a.nodeName.toUpperCase() ||
          "TH" == a.nodeName.toUpperCase()
        )
          for (
            u = (u = +a.getAttribute("colspan")) && 0 !== u && 1 !== u ? u : 1,
              c =
                (c = +a.getAttribute("rowspan")) && 0 !== c && 1 !== c ? c : 1,
              s = (function (e, t, n) {
                for (var a = e[t]; a[n]; ) n++;
                return n;
              })(e, r, 0),
              d = 1 === u,
              l = 0;
            l < u;
            l++
          )
            for (o = 0; o < c; o++)
              (e[r + o][s + l] = { cell: a, unique: d }), (e[r + o].nTr = n);
        a = a.nextSibling;
      }
  }
  function de(e, t, n) {
    var a = [];
    n || ((n = e.aoHeader), t && ce((n = []), t));
    for (var r = 0, o = n.length; r < o; r++)
      for (var l = 0, i = n[r].length; l < i; l++)
        !n[r][l].unique || (a[l] && e.bSortCellsTop) || (a[l] = n[r][l].cell);
    return a;
  }
  function fe(r, e, t) {
    var o, l, n;
    dt(r, "aoServerParams", "serverParams", [e]),
      e &&
        W.isArray(e) &&
        ((o = {}),
        (l = /(.*?)\[\]$/),
        W.each(e, function (e, t) {
          var n,
            a = t.name.match(l);
          a
            ? ((n = a[0]), o[n] || (o[n] = []), o[n].push(t.value))
            : (o[t.name] = t.value);
        }),
        (e = o));
    function a(e) {
      dt(r, null, "xhr", [r, e, r.jqXHR]), t(e);
    }
    var i,
      s = r.ajax,
      u = r.oInstance;
    W.isPlainObject(s) &&
      s.data &&
      ((n = s.data),
      (i = W.isFunction(n) ? n(e, r) : n),
      (e = W.isFunction(n) && i ? i : W.extend(!0, e, i)),
      delete s.data);
    var c = {
      data: e,
      success: function (e) {
        var t = e.error || e.sError;
        t && lt(r, 0, t), (r.json = e), a(e);
      },
      dataType: "json",
      cache: !1,
      type: r.sServerMethod,
      error: function (e, t, n) {
        var a = dt(r, null, "xhr", [r, null, r.jqXHR]);
        -1 === W.inArray(!0, a) &&
          ("parsererror" == t
            ? lt(r, 0, "Invalid JSON response", 1)
            : 4 === e.readyState && lt(r, 0, "Ajax error", 7)),
          Ee(r, !1);
      },
    };
    (r.oAjaxData = e),
      dt(r, null, "preXhr", [r, e]),
      r.fnServerData
        ? r.fnServerData.call(
            u,
            r.sAjaxSource,
            W.map(e, function (e, t) {
              return { name: t, value: e };
            }),
            a,
            r
          )
        : r.sAjaxSource || "string" == typeof s
        ? (r.jqXHR = W.ajax(W.extend(c, { url: s || r.sAjaxSource })))
        : W.isFunction(s)
        ? (r.jqXHR = s.call(u, e, a, r))
        : ((r.jqXHR = W.ajax(W.extend(c, s))), (s.data = n));
  }
  function pe(t) {
    return (
      !t.bAjaxDataGet ||
      (t.iDraw++,
      Ee(t, !0),
      fe(t, he(t), function (e) {
        ge(t, e);
      }),
      !1)
    );
  }
  function he(e) {
    function n(e, t) {
      c.push({ name: e, value: t });
    }
    var t,
      a,
      r,
      o = e.aoColumns,
      l = o.length,
      i = e.oFeatures,
      s = e.oPreviousSearch,
      u = e.aoPreSearchCols,
      c = [],
      d = Ye(e),
      f = e._iDisplayStart,
      p = !1 !== i.bPaginate ? e._iDisplayLength : -1;
    n("sEcho", e.iDraw),
      n("iColumns", l),
      n("sColumns", z(o, "sName").join(",")),
      n("iDisplayStart", f),
      n("iDisplayLength", p);
    for (
      var h = {
          draw: e.iDraw,
          columns: [],
          order: [],
          start: f,
          length: p,
          search: { value: s.sSearch, regex: s.bRegex },
        },
        g = 0;
      g < l;
      g++
    )
      (a = o[g]),
        (r = u[g]),
        (t = "function" == typeof a.mData ? "function" : a.mData),
        h.columns.push({
          data: t,
          name: a.sName,
          searchable: a.bSearchable,
          orderable: a.bSortable,
          search: { value: r.sSearch, regex: r.bRegex },
        }),
        n("mDataProp_" + g, t),
        i.bFilter &&
          (n("sSearch_" + g, r.sSearch),
          n("bRegex_" + g, r.bRegex),
          n("bSearchable_" + g, a.bSearchable)),
        i.bSort && n("bSortable_" + g, a.bSortable);
    i.bFilter && (n("sSearch", s.sSearch), n("bRegex", s.bRegex)),
      i.bSort &&
        (W.each(d, function (e, t) {
          h.order.push({ column: t.col, dir: t.dir }),
            n("iSortCol_" + e, t.col),
            n("sSortDir_" + e, t.dir);
        }),
        n("iSortingCols", d.length));
    var b = L.ext.legacy.ajax;
    return null === b ? (e.sAjaxSource ? c : h) : b ? c : h;
  }
  function ge(e, n) {
    function t(e, t) {
      return n[e] !== J ? n[e] : n[t];
    }
    var a = be(e, n),
      r = t("sEcho", "draw"),
      o = t("iTotalRecords", "recordsTotal"),
      l = t("iTotalDisplayRecords", "recordsFiltered");
    if (r) {
      if (+r < e.iDraw) return;
      e.iDraw = +r;
    }
    K(e),
      (e._iRecordsTotal = parseInt(o, 10)),
      (e._iRecordsDisplay = parseInt(l, 10));
    for (var i = 0, s = a.length; i < s; i++) M(e, a[i]);
    (e.aiDisplay = e.aiDisplayMaster.slice()),
      (e.bAjaxDataGet = !1),
      ie(e),
      e._bInitComplete || ke(e, n),
      (e.bAjaxDataGet = !0),
      Ee(e, !1);
  }
  function be(e, t) {
    var n =
      W.isPlainObject(e.ajax) && e.ajax.dataSrc !== J
        ? e.ajax.dataSrc
        : e.sAjaxDataProp;
    return "data" === n ? t.aaData || t[n] : "" !== n ? Y(n)(t) : t;
  }
  function me(n) {
    function e() {
      l.f;
      var e = this.value ? this.value : "";
      e != o.sSearch &&
        (ye(n, {
          sSearch: e,
          bRegex: o.bRegex,
          bSmart: o.bSmart,
          bCaseInsensitive: o.bCaseInsensitive,
        }),
        (n._iDisplayStart = 0),
        ie(n));
    }
    var t = n.oClasses,
      a = n.sTableId,
      r = n.oLanguage,
      o = n.oPreviousSearch,
      l = n.aanFeatures,
      i = '<input type="search" class="' + t.sFilterInput + '"/>',
      s = (s = r.sSearch).match(/_INPUT_/) ? s.replace("_INPUT_", i) : s + i,
      u = W("<div/>", {
        id: l.f ? null : a + "_filter",
        class: t.sFilter,
      }).append(W("<label/>").append(s)),
      c = null !== n.searchDelay ? n.searchDelay : "ssp" === ht(n) ? 400 : 0,
      d = W("input", u)
        .val(o.sSearch)
        .attr("placeholder", r.sSearchPlaceholder)
        .bind("keyup.DT search.DT input.DT paste.DT cut.DT", c ? Ve(e, c) : e)
        .bind("keypress.DT", function (e) {
          if (13 == e.keyCode) return !1;
        })
        .attr("aria-controls", a);
    return (
      W(n.nTable).on("search.dt.DT", function (e, t) {
        if (n === t)
          try {
            d[0] !== y.activeElement && d.val(o.sSearch);
          } catch (e) {}
      }),
      u[0]
    );
  }
  function ye(e, t, n) {
    function a(e) {
      (o.sSearch = e.sSearch),
        (o.bRegex = e.bRegex),
        (o.bSmart = e.bSmart),
        (o.bCaseInsensitive = e.bCaseInsensitive);
    }
    function r(e) {
      return e.bEscapeRegex !== J ? !e.bEscapeRegex : e.bRegex;
    }
    var o = e.oPreviousSearch,
      l = e.aoPreSearchCols;
    if ((_(e), "ssp" != ht(e))) {
      xe(e, t.sSearch, n, r(t), t.bSmart, t.bCaseInsensitive), a(t);
      for (var i = 0; i < l.length; i++)
        Se(e, l[i].sSearch, i, r(l[i]), l[i].bSmart, l[i].bCaseInsensitive);
      ve(e);
    } else a(t);
    (e.bFiltered = !0), dt(e, null, "search", [e]);
  }
  function ve(e) {
    for (
      var t, n, a = L.ext.search, r = e.aiDisplay, o = 0, l = a.length;
      o < l;
      o++
    ) {
      for (var i = [], s = 0, u = r.length; s < u; s++)
        (n = r[s]),
          (t = e.aoData[n]),
          a[o](e, t._aFilterData, n, t._aData, s) && i.push(n);
      (r.length = 0), W.merge(r, i);
    }
  }
  function Se(e, t, n, a, r, o) {
    if ("" !== t)
      for (
        var l, i = e.aiDisplay, s = De(t, a, r, o), u = i.length - 1;
        0 <= u;
        u--
      )
        (l = e.aoData[i[u]]._aFilterData[n]), s.test(l) || i.splice(u, 1);
  }
  function xe(e, t, n, a, r, o) {
    var l,
      i,
      s,
      u = De(t, a, r, o),
      c = e.oPreviousSearch.sSearch,
      d = e.aiDisplayMaster;
    if ((0 !== L.ext.search.length && (n = !0), (i = Te(e)), t.length <= 0))
      e.aiDisplay = d.slice();
    else
      for (
        (i || n || c.length > t.length || 0 !== t.indexOf(c) || e.bSorted) &&
          (e.aiDisplay = d.slice()),
          s = (l = e.aiDisplay).length - 1;
        0 <= s;
        s--
      )
        u.test(e.aoData[l[s]]._sFilterRow) || l.splice(s, 1);
  }
  function De(e, t, n, a) {
    return (
      (e = t ? e : we(e)),
      n &&
        (e =
          "^(?=.*?" +
          W.map(e.match(/"[^"]+"|[^ ]+/g) || [""], function (e) {
            var t;
            return (
              '"' === e.charAt(0) && (e = (t = e.match(/^"(.*)"$/)) ? t[1] : e),
              e.replace('"', "")
            );
          }).join(")(?=.*?") +
          ").*$"),
      new RegExp(e, a ? "i" : "")
    );
  }
  var we = L.util.escapeRegex,
    Ie = W("<div>")[0],
    _e = Ie.textContent !== J;
  function Te(e) {
    for (
      var t,
        n,
        a,
        r,
        o,
        l,
        i = e.aoColumns,
        s = L.ext.type.search,
        u = !1,
        c = 0,
        d = e.aoData.length;
      c < d;
      c++
    )
      if (!(l = e.aoData[c])._aFilterData) {
        for (r = [], n = 0, a = i.length; n < a; n++)
          (t = i[n]).bSearchable
            ? ((o = T(e, c, n, "filter")),
              s[t.sType] && (o = s[t.sType](o)),
              null === o && (o = ""),
              "string" != typeof o && o.toString && (o = o.toString()))
            : (o = ""),
            o.indexOf &&
              -1 !== o.indexOf("&") &&
              ((Ie.innerHTML = o), (o = _e ? Ie.textContent : Ie.innerText)),
            o.replace && (o = o.replace(/[\r\n]/g, "")),
            r.push(o);
        (l._aFilterData = r), (l._sFilterRow = r.join("  ")), (u = !0);
      }
    return u;
  }
  function Ce(e) {
    return {
      search: e.sSearch,
      smart: e.bSmart,
      regex: e.bRegex,
      caseInsensitive: e.bCaseInsensitive,
    };
  }
  function Fe(e) {
    return {
      sSearch: e.search,
      bSmart: e.smart,
      bRegex: e.regex,
      bCaseInsensitive: e.caseInsensitive,
    };
  }
  function Ae(e) {
    var t = e.sTableId,
      n = e.aanFeatures.i,
      a = W("<div/>", { class: e.oClasses.sInfo, id: n ? null : t + "_info" });
    return (
      n ||
        (e.aoDrawCallback.push({ fn: Re, sName: "information" }),
        a.attr("role", "status").attr("aria-live", "polite"),
        W(e.nTable).attr("aria-describedby", t + "_info")),
      a[0]
    );
  }
  function Re(e) {
    var t,
      n,
      a,
      r,
      o,
      l,
      i,
      s = e.aanFeatures.i;
    0 !== s.length &&
      ((t = e.oLanguage),
      (n = e._iDisplayStart + 1),
      (a = e.fnDisplayEnd()),
      (r = e.fnRecordsTotal()),
      (l = (o = e.fnRecordsDisplay()) ? t.sInfo : t.sInfoEmpty),
      o !== r && (l += " " + t.sInfoFiltered),
      (l = Le(e, (l += t.sInfoPostFix))),
      null !== (i = t.fnInfoCallback) &&
        (l = i.call(e.oInstance, e, n, a, r, o, l)),
      W(s).html(l));
  }
  function Le(e, t) {
    var n = e.fnFormatNumber,
      a = e._iDisplayStart + 1,
      r = e._iDisplayLength,
      o = e.fnRecordsDisplay(),
      l = -1 === r;
    return t
      .replace(/_START_/g, n.call(e, a))
      .replace(/_END_/g, n.call(e, e.fnDisplayEnd()))
      .replace(/_MAX_/g, n.call(e, e.fnRecordsTotal()))
      .replace(/_TOTAL_/g, n.call(e, o))
      .replace(/_PAGE_/g, n.call(e, l ? 1 : Math.ceil(a / r)))
      .replace(/_PAGES_/g, n.call(e, l ? 1 : Math.ceil(o / r)));
  }
  function Pe(n) {
    var a,
      e,
      t,
      r = n.iInitDisplayStart,
      o = n.aoColumns,
      l = n.oFeatures,
      i = n.bDeferLoading;
    if (n.bInitialised) {
      for (
        ue(n),
          oe(n),
          le(n, n.aoHeader),
          le(n, n.aoFooter),
          Ee(n, !0),
          l.bAutoWidth && ze(n),
          a = 0,
          e = o.length;
        a < e;
        a++
      )
        (t = o[a]).sWidth && (t.nTh.style.width = $e(t.sWidth));
      dt(n, null, "preInit", [n]), se(n);
      var s = ht(n);
      ("ssp" == s && !i) ||
        ("ajax" == s
          ? fe(n, [], function (e) {
              var t = be(n, e);
              for (a = 0; a < t.length; a++) M(n, t[a]);
              (n.iInitDisplayStart = r), se(n), Ee(n, !1), ke(n, e);
            })
          : (Ee(n, !1), ke(n)));
    } else
      setTimeout(function () {
        Pe(n);
      }, 200);
  }
  function ke(e, t) {
    (e._bInitComplete = !0),
      (t || e.oInit.aaData) && V(e),
      dt(e, null, "plugin-init", [e, t]),
      dt(e, "aoInitComplete", "init", [e, t]);
  }
  function je(e, t) {
    var n = parseInt(t, 10);
    (e._iDisplayLength = n), ft(e), dt(e, null, "length", [e, n]);
  }
  function Be(a) {
    for (
      var e = a.oClasses,
        t = a.sTableId,
        n = a.aLengthMenu,
        r = W.isArray(n[0]),
        o = r ? n[0] : n,
        l = r ? n[1] : n,
        i = W("<select/>", {
          name: t + "_length",
          "aria-controls": t,
          class: e.sLengthSelect,
        }),
        s = 0,
        u = o.length;
      s < u;
      s++
    )
      i[0][s] = new Option(l[s], o[s]);
    var c = W("<div><label/></div>").addClass(e.sLength);
    return (
      a.aanFeatures.l || (c[0].id = t + "_length"),
      c
        .children()
        .append(a.oLanguage.sLengthMenu.replace("_MENU_", i[0].outerHTML)),
      W("select", c)
        .val(a._iDisplayLength)
        .bind("change.DT", function (e) {
          je(a, W(this).val()), ie(a);
        }),
      W(a.nTable).bind("length.dt.DT", function (e, t, n) {
        a === t && W("select", c).val(n);
      }),
      c[0]
    );
  }
  function Oe(e) {
    function c(e) {
      ie(e);
    }
    var t = e.sPaginationType,
      d = L.ext.pager[t],
      f = "function" == typeof d,
      n = W("<div/>").addClass(e.oClasses.sPaging + t)[0],
      p = e.aanFeatures;
    return (
      f || d.fnInit(e, n, c),
      p.p ||
        ((n.id = e.sTableId + "_paginate"),
        e.aoDrawCallback.push({
          fn: function (e) {
            if (f)
              for (
                var t = e._iDisplayStart,
                  n = e._iDisplayLength,
                  a = e.fnRecordsDisplay(),
                  r = -1 === n,
                  o = r ? 0 : Math.ceil(t / n),
                  l = r ? 1 : Math.ceil(a / n),
                  i = d(o, l),
                  s = 0,
                  u = p.p.length;
                s < u;
                s++
              )
                pt(e, "pageButton")(e, p.p[s], s, i, o, l);
            else d.fnUpdate(e, c);
          },
          sName: "pagination",
        })),
      n
    );
  }
  function Ne(e, t, n) {
    var a = e._iDisplayStart,
      r = e._iDisplayLength,
      o = e.fnRecordsDisplay();
    0 === o || -1 === r
      ? (a = 0)
      : "number" == typeof t
      ? o < (a = t * r) && (a = 0)
      : "first" == t
      ? (a = 0)
      : "previous" == t
      ? (a = 0 <= r ? a - r : 0) < 0 && (a = 0)
      : "next" == t
      ? a + r < o && (a += r)
      : "last" == t
      ? (a = Math.floor((o - 1) / r) * r)
      : lt(e, 0, "Unknown paging action: " + t, 5);
    var l = e._iDisplayStart !== a;
    return (
      (e._iDisplayStart = a), l && (dt(e, null, "page", [e]), n && ie(e)), l
    );
  }
  function He(e) {
    return W("<div/>", {
      id: e.aanFeatures.r ? null : e.sTableId + "_processing",
      class: e.oClasses.sProcessing,
    })
      .html(e.oLanguage.sProcessing)
      .insertBefore(e.nTable)[0];
  }
  function Ee(e, t) {
    e.oFeatures.bProcessing &&
      W(e.aanFeatures.r).css("display", t ? "block" : "none"),
      dt(e, null, "processing", [e, t]);
  }
  function Me(e) {
    var t = W(e.nTable);
    t.attr("role", "grid");
    var n = e.oScroll;
    if ("" === n.sX && "" === n.sY) return e.nTable;
    function a(e) {
      return e ? $e(e) : null;
    }
    var r = n.sX,
      o = n.sY,
      l = e.oClasses,
      i = t.children("caption"),
      s = i.length ? i[0]._captionSide : null,
      u = W(t[0].cloneNode(!1)),
      c = W(t[0].cloneNode(!1)),
      d = t.children("tfoot"),
      f = "<div/>";
    d.length || (d = null);
    var p = W(f, { class: l.sScrollWrapper })
      .append(
        W(f, { class: l.sScrollHead })
          .css({
            overflow: "hidden",
            position: "relative",
            border: 0,
            width: r ? a(r) : "100%",
          })
          .append(
            W(f, { class: l.sScrollHeadInner })
              .css({ "box-sizing": "content-box", width: n.sXInner || "100%" })
              .append(
                u
                  .removeAttr("id")
                  .css("margin-left", 0)
                  .append("top" === s ? i : null)
                  .append(t.children("thead"))
              )
          )
      )
      .append(
        W(f, { class: l.sScrollBody })
          .css({ position: "relative", overflow: "auto", width: a(r) })
          .append(t)
      );
    d &&
      p.append(
        W(f, { class: l.sScrollFoot })
          .css({ overflow: "hidden", border: 0, width: r ? a(r) : "100%" })
          .append(
            W(f, { class: l.sScrollFootInner }).append(
              c
                .removeAttr("id")
                .css("margin-left", 0)
                .append("bottom" === s ? i : null)
                .append(t.children("tfoot"))
            )
          )
      );
    var h = p.children(),
      g = h[0],
      b = h[1],
      m = d ? h[2] : null;
    return (
      r &&
        W(b).on("scroll.DT", function (e) {
          var t = this.scrollLeft;
          (g.scrollLeft = t), d && (m.scrollLeft = t);
        }),
      W(b).css(o && n.bCollapse ? "max-height" : "height", o),
      (e.nScrollHead = g),
      (e.nScrollBody = b),
      (e.nScrollFoot = m),
      e.aoDrawCallback.push({ fn: Ue, sName: "scrolling" }),
      p[0]
    );
  }
  function Ue(n) {
    function e(e) {
      var t = e.style;
      (t.paddingTop = "0"),
        (t.paddingBottom = "0"),
        (t.borderTopWidth = "0"),
        (t.borderBottomWidth = "0"),
        (t.height = 0);
    }
    var t,
      a,
      r,
      o,
      l,
      i,
      s,
      u,
      c,
      d = n.oScroll,
      f = d.sX,
      p = d.sXInner,
      h = d.sY,
      g = d.iBarWidth,
      b = W(n.nScrollHead),
      m = b[0].style,
      y = b.children("div"),
      v = y[0].style,
      S = y.children("table"),
      x = n.nScrollBody,
      D = W(x),
      w = x.style,
      I = W(n.nScrollFoot).children("div"),
      _ = I.children("table"),
      T = W(n.nTHead),
      C = W(n.nTable),
      F = C[0],
      A = F.style,
      R = n.nTFoot ? W(n.nTFoot) : null,
      L = n.oBrowser,
      P = L.bScrollOversize,
      k = z(n.aoColumns, "nTh"),
      j = [],
      B = [],
      O = [],
      N = [],
      H = x.scrollHeight > x.clientHeight;
    if (n.scrollBarVis !== H && n.scrollBarVis !== J)
      return (n.scrollBarVis = H), void V(n);
    (n.scrollBarVis = H),
      C.children("thead, tfoot").remove(),
      R &&
        ((i = R.clone().prependTo(C)), (a = R.find("tr")), (o = i.find("tr"))),
      (l = T.clone().prependTo(C)),
      (t = T.find("tr")),
      (r = l.find("tr")),
      l.find("th, td").removeAttr("tabindex"),
      f || ((w.width = "100%"), (b[0].style.width = "100%")),
      W.each(de(n, l), function (e, t) {
        (s = X(n, e)), (t.style.width = n.aoColumns[s].sWidth);
      }),
      R &&
        We(function (e) {
          e.style.width = "";
        }, o),
      (c = C.outerWidth()),
      "" === f
        ? ((A.width = "100%"),
          P &&
            (C.find("tbody").height() > x.offsetHeight ||
              "scroll" == D.css("overflow-y")) &&
            (A.width = $e(C.outerWidth() - g)),
          (c = C.outerWidth()))
        : "" !== p && ((A.width = $e(p)), (c = C.outerWidth())),
      We(e, r),
      We(function (e) {
        O.push(e.innerHTML), j.push($e(W(e).css("width")));
      }, r),
      We(function (e, t) {
        -1 !== W.inArray(e, k) && (e.style.width = j[t]);
      }, t),
      W(r).height(0),
      R &&
        (We(e, o),
        We(function (e) {
          N.push(e.innerHTML), B.push($e(W(e).css("width")));
        }, o),
        We(function (e, t) {
          e.style.width = B[t];
        }, a),
        W(o).height(0)),
      We(function (e, t) {
        (e.innerHTML =
          '<div class="dataTables_sizing" style="height:0;overflow:hidden;">' +
          O[t] +
          "</div>"),
          (e.style.width = j[t]);
      }, r),
      R &&
        We(function (e, t) {
          (e.innerHTML =
            '<div class="dataTables_sizing" style="height:0;overflow:hidden;">' +
            N[t] +
            "</div>"),
            (e.style.width = B[t]);
        }, o),
      C.outerWidth() < c
        ? ((u =
            x.scrollHeight > x.offsetHeight || "scroll" == D.css("overflow-y")
              ? c + g
              : c),
          P &&
            (x.scrollHeight > x.offsetHeight ||
              "scroll" == D.css("overflow-y")) &&
            (A.width = $e(u - g)),
          ("" !== f && "" === p) || lt(n, 1, "Possible column misalignment", 6))
        : (u = "100%"),
      (w.width = $e(u)),
      (m.width = $e(u)),
      R && (n.nScrollFoot.style.width = $e(u)),
      h || (P && (w.height = $e(F.offsetHeight + g)));
    var E = C.outerWidth();
    (S[0].style.width = $e(E)), (v.width = $e(E));
    var M = C.height() > x.clientHeight || "scroll" == D.css("overflow-y"),
      U = "padding" + (L.bScrollbarLeft ? "Left" : "Right");
    (v[U] = M ? g + "px" : "0px"),
      R &&
        ((_[0].style.width = $e(E)),
        (I[0].style.width = $e(E)),
        (I[0].style[U] = M ? g + "px" : "0px")),
      C.children("colgroup").insertBefore(C.children("thead")),
      D.scroll(),
      (!n.bSorted && !n.bFiltered) || n._drawHold || (x.scrollTop = 0);
  }
  function We(e, t, n) {
    for (var a, r, o = 0, l = 0, i = t.length; l < i; ) {
      for (a = t[l].firstChild, r = n ? n[l].firstChild : null; a; )
        1 === a.nodeType && (n ? e(a, r, o) : e(a, o), o++),
          (a = a.nextSibling),
          (r = n ? r.nextSibling : null);
      l++;
    }
  }
  var Je = /<.*?>/g;
  function ze(e) {
    var t,
      n,
      a,
      r = e.nTable,
      o = e.aoColumns,
      l = e.oScroll,
      i = l.sY,
      s = l.sX,
      u = l.sXInner,
      c = o.length,
      d = R(e, "bVisible"),
      f = W("th", e.nTHead),
      p = r.getAttribute("width"),
      h = r.parentNode,
      g = !1,
      b = e.oBrowser,
      m = b.bScrollOversize,
      y = r.style.width;
    for (y && -1 !== y.indexOf("%") && (p = y), I = 0; I < d.length; I++)
      null !== (t = o[d[I]]).sWidth &&
        ((t.sWidth = Xe(t.sWidthOrig, h)), (g = !0));
    if (m || (!g && !s && !i && c == A(e) && c == f.length))
      for (I = 0; I < c; I++) {
        var v = X(e, I);
        null !== v && (o[v].sWidth = $e(f.eq(I).width()));
      }
    else {
      var S = W(r).clone().css("visibility", "hidden").removeAttr("id");
      S.find("tbody tr").remove();
      var x = W("<tr/>").appendTo(S.find("tbody"));
      for (
        S.find("thead, tfoot").remove(),
          S.append(W(e.nTHead).clone()).append(W(e.nTFoot).clone()),
          S.find("tfoot th, tfoot td").css("width", ""),
          f = de(e, S.find("thead")[0]),
          I = 0;
        I < d.length;
        I++
      )
        (t = o[d[I]]),
          (f[I].style.width =
            null !== t.sWidthOrig && "" !== t.sWidthOrig
              ? $e(t.sWidthOrig)
              : ""),
          t.sWidthOrig &&
            s &&
            W(f[I]).append(
              W("<div/>").css({
                width: t.sWidthOrig,
                margin: 0,
                padding: 0,
                border: 0,
                height: 1,
              })
            );
      if (e.aoData.length)
        for (I = 0; I < d.length; I++)
          (t = o[(n = d[I])]),
            W(qe(e, n)).clone(!1).append(t.sContentPadding).appendTo(x);
      W("[name]", S).removeAttr("name");
      var D = W("<div/>")
        .css(
          s || i
            ? {
                position: "absolute",
                top: 0,
                left: 0,
                height: 1,
                right: 0,
                overflow: "hidden",
              }
            : {}
        )
        .append(S)
        .appendTo(h);
      s && u
        ? S.width(u)
        : s
        ? (S.css("width", "auto"),
          S.removeAttr("width"),
          S.width() < h.clientWidth && p && S.width(h.clientWidth))
        : i
        ? S.width(h.clientWidth)
        : p && S.width(p);
      for (var w = 0, I = 0; I < d.length; I++) {
        var _ = W(f[I]),
          T = _.outerWidth() - _.width(),
          C = b.bBounding
            ? Math.ceil(f[I].getBoundingClientRect().width)
            : _.outerWidth();
        (w += C), (o[d[I]].sWidth = $e(C - T));
      }
      (r.style.width = $e(w)), D.remove();
    }
    p && (r.style.width = $e(p)),
      (!p && !s) ||
        e._reszEvt ||
        ((a = function () {
          W(F).bind(
            "resize.DT-" + e.sInstance,
            Ve(function () {
              V(e);
            })
          );
        }),
        m ? setTimeout(a, 1e3) : a(),
        (e._reszEvt = !0));
  }
  var Ve = L.util.throttle;
  function Xe(e, t) {
    if (!e) return 0;
    var n = W("<div/>")
        .css("width", $e(e))
        .appendTo(t || y.body),
      a = n[0].offsetWidth;
    return n.remove(), a;
  }
  function qe(e, t) {
    var n = Ge(e, t);
    if (n < 0) return null;
    var a = e.aoData[n];
    return a.nTr ? a.anCells[t] : W("<td/>").html(T(e, n, t, "display"))[0];
  }
  function Ge(e, t) {
    for (var n, a = -1, r = -1, o = 0, l = e.aoData.length; o < l; o++)
      (n = (n = (n = T(e, o, t, "display") + "").replace(Je, "")).replace(
        /&nbsp;/g,
        " "
      )).length > a && ((a = n.length), (r = o));
    return r;
  }
  function $e(e) {
    return null === e
      ? "0px"
      : "number" == typeof e
      ? e < 0
        ? "0px"
        : e + "px"
      : e.match(/\d$/)
      ? e + "px"
      : e;
  }
  function Ye(e) {
    function t(e) {
      e.length && !W.isArray(e[0]) ? p.push(e) : W.merge(p, e);
    }
    var n,
      a,
      r,
      o,
      l,
      i,
      s,
      u = [],
      c = e.aoColumns,
      d = e.aaSortingFixed,
      f = W.isPlainObject(d),
      p = [];
    for (
      W.isArray(d) && t(d),
        f && d.pre && t(d.pre),
        t(e.aaSorting),
        f && d.post && t(d.post),
        n = 0;
      n < p.length;
      n++
    )
      for (a = 0, r = (o = c[(s = p[n][0])].aDataSort).length; a < r; a++)
        (i = c[(l = o[a])].sType || "string"),
          p[n]._idx === J && (p[n]._idx = W.inArray(p[n][1], c[l].asSorting)),
          u.push({
            src: s,
            col: l,
            dir: p[n][1],
            index: p[n]._idx,
            type: i,
            formatter: L.ext.type.order[i + "-pre"],
          });
    return u;
  }
  function Ze(e) {
    var t,
      n,
      a,
      r,
      c,
      d = [],
      f = L.ext.type.order,
      p = e.aoData,
      o = (e.aoColumns, 0),
      l = e.aiDisplayMaster;
    for (_(e), t = 0, n = (c = Ye(e)).length; t < n; t++)
      (r = c[t]).formatter && o++, nt(e, r.col);
    if ("ssp" != ht(e) && 0 !== c.length) {
      for (t = 0, a = l.length; t < a; t++) d[l[t]] = t;
      o === c.length
        ? l.sort(function (e, t) {
            for (
              var n,
                a,
                r,
                o,
                l = c.length,
                i = p[e]._aSortData,
                s = p[t]._aSortData,
                u = 0;
              u < l;
              u++
            )
              if (
                0 !=
                (r =
                  (n = i[(o = c[u]).col]) < (a = s[o.col]) ? -1 : a < n ? 1 : 0)
              )
                return "asc" === o.dir ? r : -r;
            return (n = d[e]) < (a = d[t]) ? -1 : a < n ? 1 : 0;
          })
        : l.sort(function (e, t) {
            for (
              var n,
                a,
                r,
                o,
                l = c.length,
                i = p[e]._aSortData,
                s = p[t]._aSortData,
                u = 0;
              u < l;
              u++
            )
              if (
                ((n = i[(o = c[u]).col]),
                (a = s[o.col]),
                0 !==
                  (r = (f[o.type + "-" + o.dir] || f["string-" + o.dir])(n, a)))
              )
                return r;
            return (n = d[e]) < (a = d[t]) ? -1 : a < n ? 1 : 0;
          });
    }
    e.bSorted = !0;
  }
  function Qe(e) {
    for (
      var t,
        n = e.aoColumns,
        a = Ye(e),
        r = e.oLanguage.oAria,
        o = 0,
        l = n.length;
      o < l;
      o++
    ) {
      var i = n[o],
        s = i.asSorting,
        u = i.sTitle.replace(/<.*?>/g, ""),
        c = i.nTh;
      c.removeAttribute("aria-sort"),
        (t = i.bSortable
          ? u +
            ("asc" ===
            (0 < a.length && a[0].col == o
              ? (c.setAttribute(
                  "aria-sort",
                  "asc" == a[0].dir ? "ascending" : "descending"
                ),
                s[a[0].index + 1] || s[0])
              : s[0])
              ? r.sSortAscending
              : r.sSortDescending)
          : u),
        c.setAttribute("aria-label", t);
    }
  }
  function Ke(e, t, n, a) {
    function r(e, t) {
      var n = e._idx;
      return (
        n === J && (n = W.inArray(e[1], u)),
        n + 1 < u.length ? n + 1 : t ? null : 0
      );
    }
    var o,
      l,
      i = e.aoColumns[t],
      s = e.aaSorting,
      u = i.asSorting;
    "number" == typeof s[0] && (s = e.aaSorting = [s]),
      n && e.oFeatures.bSortMulti
        ? -1 !== (l = W.inArray(t, z(s, "0")))
          ? (null === (o = r(s[l], !0)) && 1 === s.length && (o = 0),
            null === o ? s.splice(l, 1) : ((s[l][1] = u[o]), (s[l]._idx = o)))
          : (s.push([t, u[0], 0]), (s[s.length - 1]._idx = 0))
        : s.length && s[0][0] == t
        ? ((o = r(s[0])), (s.length = 1), (s[0][1] = u[o]), (s[0]._idx = o))
        : ((s.length = 0), s.push([t, u[0]]), (s[0]._idx = 0)),
      se(e),
      "function" == typeof a && a(e);
  }
  function et(t, e, n, a) {
    var r = t.aoColumns[n];
    ut(e, {}, function (e) {
      !1 !== r.bSortable &&
        (t.oFeatures.bProcessing
          ? (Ee(t, !0),
            setTimeout(function () {
              Ke(t, n, e.shiftKey, a), "ssp" !== ht(t) && Ee(t, !1);
            }, 0))
          : Ke(t, n, e.shiftKey, a));
    });
  }
  function tt(e) {
    var t,
      n,
      a,
      r = e.aLastSort,
      o = e.oClasses.sSortColumn,
      l = Ye(e),
      i = e.oFeatures;
    if (i.bSort && i.bSortClasses) {
      for (t = 0, n = r.length; t < n; t++)
        (a = r[t].src),
          W(z(e.aoData, "anCells", a)).removeClass(o + (t < 2 ? t + 1 : 3));
      for (t = 0, n = l.length; t < n; t++)
        (a = l[t].src),
          W(z(e.aoData, "anCells", a)).addClass(o + (t < 2 ? t + 1 : 3));
    }
    e.aLastSort = l;
  }
  function nt(e, t) {
    var n,
      a,
      r,
      o = e.aoColumns[t],
      l = L.ext.order[o.sSortDataType];
    l && (n = l.call(e.oInstance, e, t, I(e, t)));
    for (
      var i = L.ext.type.order[o.sType + "-pre"], s = 0, u = e.aoData.length;
      s < u;
      s++
    )
      (a = e.aoData[s])._aSortData || (a._aSortData = []),
        (a._aSortData[t] && !l) ||
          ((r = l ? n[s] : T(e, s, t, "sort")),
          (a._aSortData[t] = i ? i(r) : r));
  }
  function at(n) {
    var e;
    n.oFeatures.bStateSave &&
      !n.bDestroying &&
      ((e = {
        time: +new Date(),
        start: n._iDisplayStart,
        length: n._iDisplayLength,
        order: W.extend(!0, [], n.aaSorting),
        search: Ce(n.oPreviousSearch),
        columns: W.map(n.aoColumns, function (e, t) {
          return { visible: e.bVisible, search: Ce(n.aoPreSearchCols[t]) };
        }),
      }),
      dt(n, "aoStateSaveParams", "stateSaveParams", [n, e]),
      (n.oSavedState = e),
      n.fnStateSaveCallback.call(n.oInstance, n, e));
  }
  function rt(n, e) {
    var t,
      a,
      r = n.aoColumns;
    if (n.oFeatures.bStateSave) {
      var o = n.fnStateLoadCallback.call(n.oInstance, n);
      if (o && o.time) {
        var l = dt(n, "aoStateLoadParams", "stateLoadParams", [n, o]);
        if (-1 === W.inArray(!1, l)) {
          var i = n.iStateDuration;
          if (
            !(0 < i && o.time < new Date() - 1e3 * i) &&
            r.length === o.columns.length
          ) {
            for (
              n.oLoadedState = W.extend(!0, {}, o),
                o.start !== J &&
                  ((n._iDisplayStart = o.start),
                  (n.iInitDisplayStart = o.start)),
                o.length !== J && (n._iDisplayLength = o.length),
                o.order !== J &&
                  ((n.aaSorting = []),
                  W.each(o.order, function (e, t) {
                    n.aaSorting.push(t[0] >= r.length ? [0, t[1]] : t);
                  })),
                o.search !== J && W.extend(n.oPreviousSearch, Fe(o.search)),
                t = 0,
                a = o.columns.length;
              t < a;
              t++
            ) {
              var s = o.columns[t];
              s.visible !== J && (r[t].bVisible = s.visible),
                s.search !== J && W.extend(n.aoPreSearchCols[t], Fe(s.search));
            }
            dt(n, "aoStateLoaded", "stateLoaded", [n, o]);
          }
        }
      }
    }
  }
  function ot(e) {
    var t = L.settings,
      n = W.inArray(e, z(t, "nTable"));
    return -1 !== n ? t[n] : null;
  }
  function lt(e, t, n, a) {
    if (
      ((n =
        "DataTables warning: " +
        (e ? "table id=" + e.sTableId + " - " : "") +
        n),
      a &&
        (n +=
          ". For more information about this error, please see http://datatables.net/tn/" +
          a),
      t)
    )
      F.console && console.log && console.log(n);
    else {
      var r = L.ext,
        o = r.sErrMode || r.errMode;
      if ((e && dt(e, null, "error", [e, a, n]), "alert" == o)) alert(n);
      else {
        if ("throw" == o) throw new Error(n);
        "function" == typeof o && o(e, a, n);
      }
    }
  }
  function it(n, a, e, t) {
    W.isArray(e)
      ? W.each(e, function (e, t) {
          W.isArray(t) ? it(n, a, t[0], t[1]) : it(n, a, t);
        })
      : (t === J && (t = e), a[e] !== J && (n[t] = a[e]));
  }
  function st(e, t, n) {
    var a;
    for (var r in t)
      t.hasOwnProperty(r) &&
        ((a = t[r]),
        W.isPlainObject(a)
          ? (W.isPlainObject(e[r]) || (e[r] = {}), W.extend(!0, e[r], a))
          : n && "data" !== r && "aaData" !== r && W.isArray(a)
          ? (e[r] = a.slice())
          : (e[r] = a));
    return e;
  }
  function ut(t, e, n) {
    W(t)
      .bind("click.DT", e, function (e) {
        t.blur(), n(e);
      })
      .bind("keypress.DT", e, function (e) {
        13 === e.which && (e.preventDefault(), n(e));
      })
      .bind("selectstart.DT", function () {
        return !1;
      });
  }
  function ct(e, t, n, a) {
    n && e[t].push({ fn: n, sName: a });
  }
  function dt(n, e, t, a) {
    var r,
      o = [];
    return (
      e &&
        (o = W.map(n[e].slice().reverse(), function (e, t) {
          return e.fn.apply(n.oInstance, a);
        })),
      null !== t &&
        ((r = W.Event(t + ".dt")), W(n.nTable).trigger(r, a), o.push(r.result)),
      o
    );
  }
  function ft(e) {
    var t = e._iDisplayStart,
      n = e.fnDisplayEnd(),
      a = e._iDisplayLength;
    n <= t && (t = n - a),
      (t -= t % a),
      (-1 === a || t < 0) && (t = 0),
      (e._iDisplayStart = t);
  }
  function pt(e, t) {
    var n = e.renderer,
      a = L.ext.renderer[t];
    return W.isPlainObject(n) && n[t]
      ? a[n[t]] || a._
      : ("string" == typeof n && a[n]) || a._;
  }
  function ht(e) {
    return e.oFeatures.bServerSide
      ? "ssp"
      : e.ajax || e.sAjaxSource
      ? "ajax"
      : "dom";
  }
  var gt = [],
    bt = Array.prototype,
    mt = function (e, t) {
      if (!(this instanceof mt)) return new mt(e, t);
      function n(e) {
        var t,
          n,
          a,
          r,
          o,
          l =
            ((t = e),
            (r = L.settings),
            (o = W.map(r, function (e, t) {
              return e.nTable;
            })),
            t
              ? t.nTable && t.oApi
                ? [t]
                : t.nodeName && "table" === t.nodeName.toLowerCase()
                ? -1 !== (n = W.inArray(t, o))
                  ? [r[n]]
                  : null
                : t && "function" == typeof t.settings
                ? t.settings().toArray()
                : ("string" == typeof t
                    ? (a = W(t))
                    : t instanceof W && (a = t),
                  a
                    ? a
                        .map(function (e) {
                          return -1 !== (n = W.inArray(this, o)) ? r[n] : null;
                        })
                        .toArray()
                    : void 0)
              : []);
        l && (i = i.concat(l));
      }
      var i = [];
      if (W.isArray(e)) for (var a = 0, r = e.length; a < r; a++) n(e[a]);
      else n(e);
      (this.context = m(i)),
        t && W.merge(this, t),
        (this.selector = { rows: null, cols: null, opts: null }),
        mt.extend(this, this, gt);
    };
  (L.Api = mt),
    W.extend(mt.prototype, {
      any: function () {
        return 0 !== this.count();
      },
      concat: bt.concat,
      context: [],
      count: function () {
        return this.flatten().length;
      },
      each: function (e) {
        for (var t = 0, n = this.length; t < n; t++)
          e.call(this, this[t], t, this);
        return this;
      },
      eq: function (e) {
        var t = this.context;
        return t.length > e ? new mt(t[e], this[e]) : null;
      },
      filter: function (e) {
        var t = [];
        if (bt.filter) t = bt.filter.call(this, e, this);
        else
          for (var n = 0, a = this.length; n < a; n++)
            e.call(this, this[n], n, this) && t.push(this[n]);
        return new mt(this.context, t);
      },
      flatten: function () {
        var e = [];
        return new mt(this.context, e.concat.apply(e, this.toArray()));
      },
      join: bt.join,
      indexOf:
        bt.indexOf ||
        function (e, t) {
          for (var n = t || 0, a = this.length; n < a; n++)
            if (this[n] === e) return n;
          return -1;
        },
      iterator: function (e, t, n, a) {
        var r,
          o,
          l,
          i,
          s,
          u,
          c,
          d,
          f = [],
          p = this.context,
          h = this.selector;
        for (
          "string" == typeof e && ((a = n), (n = t), (t = e), (e = !1)),
            o = 0,
            l = p.length;
          o < l;
          o++
        ) {
          var g = new mt(p[o]);
          if ("table" === t) (r = n.call(g, p[o], o)) !== J && f.push(r);
          else if ("columns" === t || "rows" === t)
            (r = n.call(g, p[o], this[o], o)) !== J && f.push(r);
          else if (
            "column" === t ||
            "column-rows" === t ||
            "row" === t ||
            "cell" === t
          )
            for (
              c = this[o],
                "column-rows" === t && (u = Dt(p[o], h.opts)),
                i = 0,
                s = c.length;
              i < s;
              i++
            )
              (d = c[i]),
                (r =
                  "cell" === t
                    ? n.call(g, p[o], d.row, d.column, o, i)
                    : n.call(g, p[o], d, o, i, u)) !== J && f.push(r);
        }
        if (f.length || a) {
          var b = new mt(p, e ? f.concat.apply([], f) : f),
            m = b.selector;
          return (m.rows = h.rows), (m.cols = h.cols), (m.opts = h.opts), b;
        }
        return this;
      },
      lastIndexOf:
        bt.lastIndexOf ||
        function (e, t) {
          return this.indexOf.apply(this.toArray.reverse(), arguments);
        },
      length: 0,
      map: function (e) {
        var t = [];
        if (bt.map) t = bt.map.call(this, e, this);
        else
          for (var n = 0, a = this.length; n < a; n++)
            t.push(e.call(this, this[n], n));
        return new mt(this.context, t);
      },
      pluck: function (t) {
        return this.map(function (e) {
          return e[t];
        });
      },
      pop: bt.pop,
      push: bt.push,
      reduce:
        bt.reduce ||
        function (e, t) {
          return w(this, e, t, 0, this.length, 1);
        },
      reduceRight:
        bt.reduceRight ||
        function (e, t) {
          return w(this, e, t, this.length - 1, -1, -1);
        },
      reverse: bt.reverse,
      selector: null,
      shift: bt.shift,
      sort: bt.sort,
      splice: bt.splice,
      toArray: function () {
        return bt.slice.call(this);
      },
      to$: function () {
        return W(this);
      },
      toJQuery: function () {
        return W(this);
      },
      unique: function () {
        return new mt(this.context, m(this));
      },
      unshift: bt.unshift,
    }),
    (mt.extend = function (e, t, n) {
      if (n.length && t && (t instanceof mt || t.__dt_wrapper))
        for (var a, r = 0, o = n.length; r < o; r++)
          (t[(a = n[r]).name] =
            "function" == typeof a.val
              ? (function (t, n, a) {
                  return function () {
                    var e = n.apply(t, arguments);
                    return mt.extend(e, e, a.methodExt), e;
                  };
                })(e, a.val, a)
              : W.isPlainObject(a.val)
              ? {}
              : a.val),
            (t[a.name].__dt_wrapper = !0),
            mt.extend(e, t[a.name], a.propExt);
    }),
    (mt.register = t =
      function (e, t) {
        if (W.isArray(e))
          for (var n = 0, a = e.length; n < a; n++) mt.register(e[n], t);
        else
          for (
            var r, o, l = e.split("."), i = gt, s = 0, u = l.length;
            s < u;
            s++
          ) {
            var c = (function (e, t) {
              for (var n = 0, a = e.length; n < a; n++)
                if (e[n].name === t) return e[n];
              return null;
            })(
              i,
              (r = (o = -1 !== l[s].indexOf("()"))
                ? l[s].replace("()", "")
                : l[s])
            );
            c ||
              ((c = { name: r, val: {}, methodExt: [], propExt: [] }),
              i.push(c)),
              s === u - 1 ? (c.val = t) : (i = o ? c.methodExt : c.propExt);
          }
      }),
    (mt.registerPlural = e =
      function (e, t, n) {
        mt.register(e, n),
          mt.register(t, function () {
            var e = n.apply(this, arguments);
            return e === this
              ? this
              : e instanceof mt
              ? e.length
                ? W.isArray(e[0])
                  ? new mt(e.context, e[0])
                  : e[0]
                : J
              : e;
          });
      });
  t("tables()", function (e) {
    return e
      ? new mt(
          (function (e, n) {
            if ("number" == typeof e) return [n[e]];
            var a = W.map(n, function (e, t) {
              return e.nTable;
            });
            return W(a)
              .filter(e)
              .map(function (e) {
                var t = W.inArray(this, a);
                return n[t];
              })
              .toArray();
          })(e, this.context)
        )
      : this;
  }),
    t("table()", function (e) {
      var t = this.tables(e),
        n = t.context;
      return n.length ? new mt(n[0]) : t;
    }),
    e("tables().nodes()", "table().node()", function () {
      return this.iterator(
        "table",
        function (e) {
          return e.nTable;
        },
        1
      );
    }),
    e("tables().body()", "table().body()", function () {
      return this.iterator(
        "table",
        function (e) {
          return e.nTBody;
        },
        1
      );
    }),
    e("tables().header()", "table().header()", function () {
      return this.iterator(
        "table",
        function (e) {
          return e.nTHead;
        },
        1
      );
    }),
    e("tables().footer()", "table().footer()", function () {
      return this.iterator(
        "table",
        function (e) {
          return e.nTFoot;
        },
        1
      );
    }),
    e("tables().containers()", "table().container()", function () {
      return this.iterator(
        "table",
        function (e) {
          return e.nTableWrapper;
        },
        1
      );
    }),
    t("draw()", function (t) {
      return this.iterator("table", function (e) {
        "page" === t
          ? ie(e)
          : ("string" == typeof t && (t = "full-hold" !== t), se(e, !1 === t));
      });
    }),
    t("page()", function (t) {
      return t === J
        ? this.page.info().page
        : this.iterator("table", function (e) {
            Ne(e, t);
          });
    }),
    t("page.info()", function (e) {
      if (0 === this.context.length) return J;
      var t = this.context[0],
        n = t._iDisplayStart,
        a = t.oFeatures.bPaginate ? t._iDisplayLength : -1,
        r = t.fnRecordsDisplay(),
        o = -1 === a;
      return {
        page: o ? 0 : Math.floor(n / a),
        pages: o ? 1 : Math.ceil(r / a),
        start: n,
        end: t.fnDisplayEnd(),
        length: a,
        recordsTotal: t.fnRecordsTotal(),
        recordsDisplay: r,
        serverSide: "ssp" === ht(t),
      };
    }),
    t("page.len()", function (t) {
      return t === J
        ? 0 !== this.context.length
          ? this.context[0]._iDisplayLength
          : J
        : this.iterator("table", function (e) {
            je(e, t);
          });
    });
  function yt(r, o, e) {
    var t, n;
    e &&
      (t = new mt(r)).one("draw", function () {
        e(t.ajax.json());
      }),
      "ssp" == ht(r)
        ? se(r, o)
        : (Ee(r, !0),
          (n = r.jqXHR) && 4 !== n.readyState && n.abort(),
          fe(r, [], function (e) {
            K(r);
            for (var t = be(r, e), n = 0, a = t.length; n < a; n++) M(r, t[n]);
            se(r, o), Ee(r, !1);
          }));
  }
  t("ajax.json()", function () {
    var e = this.context;
    if (0 < e.length) return e[0].json;
  }),
    t("ajax.params()", function () {
      var e = this.context;
      if (0 < e.length) return e[0].oAjaxData;
    }),
    t("ajax.reload()", function (t, n) {
      return this.iterator("table", function (e) {
        yt(e, !1 === n, t);
      });
    }),
    t("ajax.url()", function (t) {
      var e = this.context;
      return t === J
        ? 0 === e.length
          ? J
          : (e = e[0]).ajax
          ? W.isPlainObject(e.ajax)
            ? e.ajax.url
            : e.ajax
          : e.sAjaxSource
        : this.iterator("table", function (e) {
            W.isPlainObject(e.ajax) ? (e.ajax.url = t) : (e.ajax = t);
          });
    }),
    t("ajax.url().load()", function (t, n) {
      return this.iterator("table", function (e) {
        yt(e, !1 === n, t);
      });
    });
  function vt(e, t, n, a, r) {
    var o,
      l,
      i,
      s,
      u,
      c,
      d = [],
      f = typeof t;
    for (
      (t && "string" != f && "function" != f && t.length !== J) || (t = [t]),
        i = 0,
        s = t.length;
      i < s;
      i++
    )
      for (
        u = 0, c = (l = t[i] && t[i].split ? t[i].split(",") : [t[i]]).length;
        u < c;
        u++
      )
        (o = n("string" == typeof l[u] ? W.trim(l[u]) : l[u])) &&
          o.length &&
          (d = d.concat(o));
    var p = g.selector[e];
    if (p.length) for (i = 0, s = p.length; i < s; i++) d = p[i](a, r, d);
    return m(d);
  }
  function St(e) {
    return (
      (e = e || {}).filter && e.search === J && (e.search = e.filter),
      W.extend({ search: "none", order: "current", page: "all" }, e)
    );
  }
  function xt(e) {
    for (var t = 0, n = e.length; t < n; t++)
      if (0 < e[t].length)
        return (
          (e[0] = e[t]),
          (e[0].length = 1),
          (e.length = 1),
          (e.context = [e.context[t]]),
          e
        );
    return (e.length = 0), e;
  }
  var Dt = function (e, t) {
    var n,
      a,
      r,
      o = [],
      l = e.aiDisplay,
      i = e.aiDisplayMaster,
      s = t.search,
      u = t.order,
      c = t.page;
    if ("ssp" == ht(e)) return "removed" === s ? [] : h(0, i.length);
    if ("current" == c)
      for (n = e._iDisplayStart, a = e.fnDisplayEnd(); n < a; n++) o.push(l[n]);
    else if ("current" == u || "applied" == u)
      o =
        "none" == s
          ? i.slice()
          : "applied" == s
          ? l.slice()
          : W.map(i, function (e, t) {
              return -1 === W.inArray(e, l) ? e : null;
            });
    else if ("index" == u || "original" == u)
      for (n = 0, a = e.aoData.length; n < a; n++)
        ("none" == s ||
          (-1 === (r = W.inArray(n, l)) && "removed" == s) ||
          (0 <= r && "applied" == s)) &&
          o.push(n);
    return o;
  };
  t("rows()", function (t, n) {
    t === J ? (t = "") : W.isPlainObject(t) && ((n = t), (t = "")), (n = St(n));
    var e = this.iterator(
      "table",
      function (e) {
        return vt(
          "row",
          t,
          function (n) {
            var e = p(n);
            if (null !== e && !i) return [e];
            var t = Dt(l, i);
            if (null !== e && -1 !== W.inArray(e, t)) return [e];
            if (!n) return t;
            if ("function" == typeof n)
              return W.map(t, function (e) {
                var t = l.aoData[e];
                return n(e, t._aData, t.nTr) ? e : null;
              });
            var a = S(v(l.aoData, t, "nTr"));
            if (n.nodeName) {
              if (n._DT_RowIndex !== J) return [n._DT_RowIndex];
              if (n._DT_CellIndex) return [n._DT_CellIndex.row];
              var r = W(n).closest("*[data-dt-row]");
              return r.length ? [r.data("dt-row")] : [];
            }
            if ("string" == typeof n && "#" === n.charAt(0)) {
              var o = l.aIds[n.replace(/^#/, "")];
              if (o !== J) return [o.idx];
            }
            return W(a)
              .filter(n)
              .map(function () {
                return this._DT_RowIndex;
              })
              .toArray();
          },
          (l = e),
          (i = n)
        );
        var l, i;
      },
      1
    );
    return (e.selector.rows = t), (e.selector.opts = n), e;
  }),
    t("rows().nodes()", function () {
      return this.iterator(
        "row",
        function (e, t) {
          return e.aoData[t].nTr || J;
        },
        1
      );
    }),
    t("rows().data()", function () {
      return this.iterator(
        !0,
        "rows",
        function (e, t) {
          return v(e.aoData, t, "_aData");
        },
        1
      );
    }),
    e("rows().cache()", "row().cache()", function (a) {
      return this.iterator(
        "row",
        function (e, t) {
          var n = e.aoData[t];
          return "search" === a ? n._aFilterData : n._aSortData;
        },
        1
      );
    }),
    e("rows().invalidate()", "row().invalidate()", function (n) {
      return this.iterator("row", function (e, t) {
        te(e, t, n);
      });
    }),
    e("rows().indexes()", "row().index()", function () {
      return this.iterator(
        "row",
        function (e, t) {
          return t;
        },
        1
      );
    }),
    e("rows().ids()", "row().id()", function (e) {
      for (var t = [], n = this.context, a = 0, r = n.length; a < r; a++)
        for (var o = 0, l = this[a].length; o < l; o++) {
          var i = n[a].rowIdFn(n[a].aoData[this[a][o]]._aData);
          t.push((!0 === e ? "#" : "") + i);
        }
      return new mt(n, t);
    }),
    e("rows().remove()", "row().remove()", function () {
      var f = this;
      return (
        this.iterator("row", function (e, t, n) {
          var a,
            r,
            o,
            l,
            i,
            s,
            u = e.aoData,
            c = u[t];
          for (u.splice(t, 1), a = 0, r = u.length; a < r; a++)
            if (
              ((s = (i = u[a]).anCells),
              null !== i.nTr && (i.nTr._DT_RowIndex = a),
              null !== s)
            )
              for (o = 0, l = s.length; o < l; o++) s[o]._DT_CellIndex.row = a;
          ee(e.aiDisplayMaster, t), ee(e.aiDisplay, t), ee(f[n], t, !1), ft(e);
          var d = e.rowIdFn(c._aData);
          d !== J && delete e.aIds[d];
        }),
        this.iterator("table", function (e) {
          for (var t = 0, n = e.aoData.length; t < n; t++) e.aoData[t].idx = t;
        }),
        this
      );
    }),
    t("rows.add()", function (o) {
      var e = this.iterator(
          "table",
          function (e) {
            for (var t, n = [], a = 0, r = o.length; a < r; a++)
              (t = o[a]).nodeName && "TR" === t.nodeName.toUpperCase()
                ? n.push(U(e, t)[0])
                : n.push(M(e, t));
            return n;
          },
          1
        ),
        t = this.rows(-1);
      return t.pop(), W.merge(t, e), t;
    }),
    t("row()", function (e, t) {
      return xt(this.rows(e, t));
    }),
    t("row().data()", function (e) {
      var t = this.context;
      return e === J
        ? t.length && this.length
          ? t[0].aoData[this[0]]._aData
          : J
        : ((t[0].aoData[this[0]]._aData = e), te(t[0], this[0], "data"), this);
    }),
    t("row().node()", function () {
      var e = this.context;
      return (e.length && this.length && e[0].aoData[this[0]].nTr) || null;
    }),
    t("row.add()", function (t) {
      t instanceof W && t.length && (t = t[0]);
      var e = this.iterator("table", function (e) {
        return t.nodeName && "TR" === t.nodeName.toUpperCase()
          ? U(e, t)[0]
          : M(e, t);
      });
      return this.row(e[0]);
    });
  function wt(e, t) {
    var n,
      a = e.context;
    !a.length ||
      ((n = a[0].aoData[t !== J ? t : e[0]]) &&
        n._details &&
        (n._details.remove(), (n._detailsShow = J), (n._details = J)));
  }
  function It(e, t) {
    var n,
      a = e.context;
    a.length &&
      e.length &&
      (n = a[0].aoData[e[0]])._details &&
      ((n._detailsShow = t)
        ? n._details.insertAfter(n.nTr)
        : n._details.detach(),
      _t(a[0]));
  }
  var _t = function (s) {
      var r = new mt(s),
        e = ".dt.DT_details",
        t = "draw" + e,
        n = "column-visibility" + e,
        a = "destroy" + e,
        u = s.aoData;
      r.off(t + " " + n + " " + a),
        0 < z(u, "_details").length &&
          (r.on(t, function (e, t) {
            s === t &&
              r
                .rows({ page: "current" })
                .eq(0)
                .each(function (e) {
                  var t = u[e];
                  t._detailsShow && t._details.insertAfter(t.nTr);
                });
          }),
          r.on(n, function (e, t, n, a) {
            if (s === t)
              for (var r, o = A(t), l = 0, i = u.length; l < i; l++)
                (r = u[l])._details &&
                  r._details.children("td[colspan]").attr("colspan", o);
          }),
          r.on(a, function (e, t) {
            if (s === t)
              for (var n = 0, a = u.length; n < a; n++)
                u[n]._details && wt(r, n);
          }));
    },
    Tt = "row().child",
    Ct = Tt + "()";
  t(Ct, function (e, t) {
    var o,
      n,
      l,
      i,
      a = this.context;
    return e === J
      ? a.length && this.length
        ? a[0].aoData[this[0]]._details
        : J
      : (!0 === e
          ? this.child.show()
          : !1 === e
          ? wt(this)
          : a.length &&
            this.length &&
            ((o = a[0]),
            (n = a[0].aoData[this[0]]),
            (l = []),
            (i = function (e, t) {
              var n;
              if (W.isArray(e) || e instanceof W)
                for (var a = 0, r = e.length; a < r; a++) i(e[a], t);
              else
                e.nodeName && "tr" === e.nodeName.toLowerCase()
                  ? l.push(e)
                  : ((n = W("<tr><td/></tr>").addClass(t)),
                    (W("td", n).addClass(t).html(e)[0].colSpan = A(o)),
                    l.push(n[0]));
            })(e, t),
            n._details && n._details.remove(),
            (n._details = W(l)),
            n._detailsShow && n._details.insertAfter(n.nTr)),
        this);
  }),
    t([Tt + ".show()", Ct + ".show()"], function (e) {
      return It(this, !0), this;
    }),
    t([Tt + ".hide()", Ct + ".hide()"], function () {
      return It(this, !1), this;
    }),
    t([Tt + ".remove()", Ct + ".remove()"], function () {
      return wt(this), this;
    }),
    t(Tt + ".isShown()", function () {
      var e = this.context;
      return (
        (e.length && this.length && e[0].aoData[this[0]]._detailsShow) || !1
      );
    });
  function Ft(e, t, n, a, r) {
    for (var o = [], l = 0, i = r.length; l < i; l++) o.push(T(e, r[l], t));
    return o;
  }
  var At = /^(.+):(name|visIdx|visible)$/;
  t("columns()", function (n, a) {
    n === J ? (n = "") : W.isPlainObject(n) && ((a = n), (n = "")), (a = St(a));
    var e = this.iterator(
      "table",
      function (e) {
        return (
          (t = n),
          (u = a),
          (c = (s = e).aoColumns),
          (d = z(c, "sName")),
          (f = z(c, "nTh")),
          vt(
            "column",
            t,
            function (n) {
              var e = p(n);
              if ("" === n) return h(c.length);
              if (null !== e) return [0 <= e ? e : c.length + e];
              if ("function" == typeof n) {
                var a = Dt(s, u);
                return W.map(c, function (e, t) {
                  return n(t, Ft(s, t, 0, 0, a), f[t]) ? t : null;
                });
              }
              var r = "string" == typeof n ? n.match(At) : "";
              if (r)
                switch (r[2]) {
                  case "visIdx":
                  case "visible":
                    var t = parseInt(r[1], 10);
                    if (t < 0) {
                      var o = W.map(c, function (e, t) {
                        return e.bVisible ? t : null;
                      });
                      return [o[o.length + t]];
                    }
                    return [X(s, t)];
                  case "name":
                    return W.map(d, function (e, t) {
                      return e === r[1] ? t : null;
                    });
                  default:
                    return [];
                }
              if (n.nodeName && n._DT_CellIndex)
                return [n._DT_CellIndex.column];
              var l = W(f)
                .filter(n)
                .map(function () {
                  return W.inArray(this, f);
                })
                .toArray();
              if (l.length || !n.nodeName) return l;
              var i = W(n).closest("*[data-dt-column]");
              return i.length ? [i.data("dt-column")] : [];
            },
            s,
            u
          )
        );
        var s, t, u, c, d, f;
      },
      1
    );
    return (e.selector.cols = n), (e.selector.opts = a), e;
  }),
    e("columns().header()", "column().header()", function (e, t) {
      return this.iterator(
        "column",
        function (e, t) {
          return e.aoColumns[t].nTh;
        },
        1
      );
    }),
    e("columns().footer()", "column().footer()", function (e, t) {
      return this.iterator(
        "column",
        function (e, t) {
          return e.aoColumns[t].nTf;
        },
        1
      );
    }),
    e("columns().data()", "column().data()", function () {
      return this.iterator("column-rows", Ft, 1);
    }),
    e("columns().dataSrc()", "column().dataSrc()", function () {
      return this.iterator(
        "column",
        function (e, t) {
          return e.aoColumns[t].mData;
        },
        1
      );
    }),
    e("columns().cache()", "column().cache()", function (o) {
      return this.iterator(
        "column-rows",
        function (e, t, n, a, r) {
          return v(
            e.aoData,
            r,
            "search" === o ? "_aFilterData" : "_aSortData",
            t
          );
        },
        1
      );
    }),
    e("columns().nodes()", "column().nodes()", function () {
      return this.iterator(
        "column-rows",
        function (e, t, n, a, r) {
          return v(e.aoData, r, "anCells", t);
        },
        1
      );
    }),
    e("columns().visible()", "column().visible()", function (n, a) {
      var e = this.iterator("column", function (e, t) {
        return n === J
          ? e.aoColumns[t].bVisible
          : void (function (e, t, n) {
              var a,
                r,
                o = e.aoColumns,
                l = o[t],
                i = e.aoData;
              if (n === J) return l.bVisible;
              if (l.bVisible !== n) {
                if (n)
                  for (
                    var s = W.inArray(!0, z(o, "bVisible"), t + 1),
                      u = 0,
                      c = i.length;
                    u < c;
                    u++
                  )
                    (r = i[u].nTr),
                      (a = i[u].anCells),
                      r && r.insertBefore(a[t], a[s] || null);
                else W(z(e.aoData, "anCells", t)).detach();
                (l.bVisible = n), le(e, e.aoHeader), le(e, e.aoFooter), at(e);
              }
            })(e, t, n);
      });
      return (
        n !== J &&
          (this.iterator("column", function (e, t) {
            dt(e, null, "column-visibility", [e, t, n, a]);
          }),
          (a !== J && !a) || this.columns.adjust()),
        e
      );
    }),
    e("columns().indexes()", "column().index()", function (n) {
      return this.iterator(
        "column",
        function (e, t) {
          return "visible" === n ? I(e, t) : t;
        },
        1
      );
    }),
    t("columns.adjust()", function () {
      return this.iterator(
        "table",
        function (e) {
          V(e);
        },
        1
      );
    }),
    t("column.index()", function (e, t) {
      if (0 !== this.context.length) {
        var n = this.context[0];
        if ("fromVisible" === e || "toData" === e) return X(n, t);
        if ("fromData" === e || "toVisible" === e) return I(n, t);
      }
    }),
    t("column()", function (e, t) {
      return xt(this.columns(e, t));
    });
  var Rt, Lt, Pt;
  t("cells()", function (b, e, m) {
    if (
      (W.isPlainObject(b) &&
        (b.row === J ? ((m = b), (b = null)) : ((m = e), (e = null))),
      W.isPlainObject(e) && ((m = e), (e = null)),
      null === e || e === J)
    )
      return this.iterator("table", function (e) {
        return (
          (a = e),
          (t = b),
          (n = St(m)),
          (d = a.aoData),
          (f = Dt(a, n)),
          (p = S(v(d, f, "anCells"))),
          (h = W([].concat.apply([], p))),
          (g = a.aoColumns.length),
          vt(
            "cell",
            t,
            function (e) {
              var t = "function" == typeof e;
              if (null === e || e === J || t) {
                for (o = [], l = 0, i = f.length; l < i; l++)
                  for (r = f[l], s = 0; s < g; s++)
                    (u = { row: r, column: s }),
                      t
                        ? ((c = d[r]),
                          e(u, T(a, r, s), c.anCells ? c.anCells[s] : null) &&
                            o.push(u))
                        : o.push(u);
                return o;
              }
              if (W.isPlainObject(e)) return [e];
              var n = h
                .filter(e)
                .map(function (e, t) {
                  return {
                    row: t._DT_CellIndex.row,
                    column: t._DT_CellIndex.column,
                  };
                })
                .toArray();
              return n.length || !e.nodeName
                ? n
                : (c = W(e).closest("*[data-dt-row]")).length
                ? [{ row: c.data("dt-row"), column: c.data("dt-column") }]
                : [];
            },
            a,
            n
          )
        );
        var a, t, n, r, o, l, i, s, u, c, d, f, p, h, g;
      });
    var n,
      a,
      r,
      o,
      l,
      i = this.columns(e, m),
      s = this.rows(b, m),
      t = this.iterator(
        "table",
        function (e, t) {
          for (n = [], a = 0, r = s[t].length; a < r; a++)
            for (o = 0, l = i[t].length; o < l; o++)
              n.push({ row: s[t][a], column: i[t][o] });
          return n;
        },
        1
      );
    return W.extend(t.selector, { cols: e, rows: b, opts: m }), t;
  }),
    e("cells().nodes()", "cell().node()", function () {
      return this.iterator(
        "cell",
        function (e, t, n) {
          var a = e.aoData[t];
          return a && a.anCells ? a.anCells[n] : J;
        },
        1
      );
    }),
    t("cells().data()", function () {
      return this.iterator(
        "cell",
        function (e, t, n) {
          return T(e, t, n);
        },
        1
      );
    }),
    e("cells().cache()", "cell().cache()", function (a) {
      return (
        (a = "search" === a ? "_aFilterData" : "_aSortData"),
        this.iterator(
          "cell",
          function (e, t, n) {
            return e.aoData[t][a][n];
          },
          1
        )
      );
    }),
    e("cells().render()", "cell().render()", function (a) {
      return this.iterator(
        "cell",
        function (e, t, n) {
          return T(e, t, n, a);
        },
        1
      );
    }),
    e("cells().indexes()", "cell().index()", function () {
      return this.iterator(
        "cell",
        function (e, t, n) {
          return { row: t, column: n, columnVisible: I(e, n) };
        },
        1
      );
    }),
    e("cells().invalidate()", "cell().invalidate()", function (a) {
      return this.iterator("cell", function (e, t, n) {
        te(e, t, a, n);
      });
    }),
    t("cell()", function (e, t, n) {
      return xt(this.cells(e, t, n));
    }),
    t("cell().data()", function (e) {
      var t = this.context,
        n = this[0];
      return e === J
        ? t.length && n.length
          ? T(t[0], n[0].row, n[0].column)
          : J
        : (C(t[0], n[0].row, n[0].column, e),
          te(t[0], n[0].row, "data", n[0].column),
          this);
    }),
    t("order()", function (t, e) {
      var n = this.context;
      return t === J
        ? 0 !== n.length
          ? n[0].aaSorting
          : J
        : ("number" == typeof t
            ? (t = [[t, e]])
            : t.length &&
              !W.isArray(t[0]) &&
              (t = Array.prototype.slice.call(arguments)),
          this.iterator("table", function (e) {
            e.aaSorting = t.slice();
          }));
    }),
    t("order.listener()", function (t, n, a) {
      return this.iterator("table", function (e) {
        et(e, t, n, a);
      });
    }),
    t("order.fixed()", function (t) {
      if (t)
        return this.iterator("table", function (e) {
          e.aaSortingFixed = W.extend(!0, {}, t);
        });
      var e = this.context,
        n = e.length ? e[0].aaSortingFixed : J;
      return W.isArray(n) ? { pre: n } : n;
    }),
    t(["columns().order()", "column().order()"], function (a) {
      var r = this;
      return this.iterator("table", function (e, t) {
        var n = [];
        W.each(r[t], function (e, t) {
          n.push([t, a]);
        }),
          (e.aaSorting = n);
      });
    }),
    t("search()", function (t, n, a, r) {
      var e = this.context;
      return t === J
        ? 0 !== e.length
          ? e[0].oPreviousSearch.sSearch
          : J
        : this.iterator("table", function (e) {
            e.oFeatures.bFilter &&
              ye(
                e,
                W.extend({}, e.oPreviousSearch, {
                  sSearch: t + "",
                  bRegex: null !== n && n,
                  bSmart: null === a || a,
                  bCaseInsensitive: null === r || r,
                }),
                1
              );
          });
    }),
    e("columns().search()", "column().search()", function (a, r, o, l) {
      return this.iterator("column", function (e, t) {
        var n = e.aoPreSearchCols;
        if (a === J) return n[t].sSearch;
        e.oFeatures.bFilter &&
          (W.extend(n[t], {
            sSearch: a + "",
            bRegex: null !== r && r,
            bSmart: null === o || o,
            bCaseInsensitive: null === l || l,
          }),
          ye(e, e.oPreviousSearch, 1));
      });
    }),
    t("state()", function () {
      return this.context.length ? this.context[0].oSavedState : null;
    }),
    t("state.clear()", function () {
      return this.iterator("table", function (e) {
        e.fnStateSaveCallback.call(e.oInstance, e, {});
      });
    }),
    t("state.loaded()", function () {
      return this.context.length ? this.context[0].oLoadedState : null;
    }),
    t("state.save()", function () {
      return this.iterator("table", function (e) {
        at(e);
      });
    }),
    (L.versionCheck = L.fnVersionCheck =
      function (e) {
        for (
          var t,
            n,
            a = L.version.split("."),
            r = e.split("."),
            o = 0,
            l = r.length;
          o < l;
          o++
        )
          if ((t = parseInt(a[o], 10) || 0) !== (n = parseInt(r[o], 10) || 0))
            return n < t;
        return !0;
      }),
    (L.isDataTable = L.fnIsDataTable =
      function (e) {
        var r = W(e).get(0),
          o = !1;
        return (
          W.each(L.settings, function (e, t) {
            var n = t.nScrollHead ? W("table", t.nScrollHead)[0] : null,
              a = t.nScrollFoot ? W("table", t.nScrollFoot)[0] : null;
            (t.nTable !== r && n !== r && a !== r) || (o = !0);
          }),
          o
        );
      }),
    (L.tables = L.fnTables =
      function (t) {
        var e = !1;
        W.isPlainObject(t) && ((e = t.api), (t = t.visible));
        var n = W.map(L.settings, function (e) {
          if (!t || (t && W(e.nTable).is(":visible"))) return e.nTable;
        });
        return e ? new mt(n) : n;
      }),
    (L.camelToHungarian = P),
    t("$()", function (e, t) {
      var n = this.rows(t).nodes(),
        a = W(n);
      return W([].concat(a.filter(e).toArray(), a.find(e).toArray()));
    }),
    W.each(["on", "one", "off"], function (e, n) {
      t(n + "()", function () {
        var e = Array.prototype.slice.call(arguments);
        e[0].match(/\.dt\b/) || (e[0] += ".dt");
        var t = W(this.tables().nodes());
        return t[n].apply(t, e), this;
      });
    }),
    t("clear()", function () {
      return this.iterator("table", function (e) {
        K(e);
      });
    }),
    t("settings()", function () {
      return new mt(this.context, this.context);
    }),
    t("init()", function () {
      var e = this.context;
      return e.length ? e[0].oInit : null;
    }),
    t("data()", function () {
      return this.iterator("table", function (e) {
        return z(e.aoData, "_aData");
      }).flatten();
    }),
    t("destroy()", function (h) {
      return (
        (h = h || !1),
        this.iterator("table", function (t) {
          var n,
            e = t.nTableWrapper.parentNode,
            a = t.oClasses,
            r = t.nTable,
            o = t.nTBody,
            l = t.nTHead,
            i = t.nTFoot,
            s = W(r),
            u = W(o),
            c = W(t.nTableWrapper),
            d = W.map(t.aoData, function (e) {
              return e.nTr;
            });
          (t.bDestroying = !0),
            dt(t, "aoDestroyCallback", "destroy", [t]),
            h || new mt(t).columns().visible(!0),
            c.unbind(".DT").find(":not(tbody *)").unbind(".DT"),
            W(F).unbind(".DT-" + t.sInstance),
            r != l.parentNode && (s.children("thead").detach(), s.append(l)),
            i &&
              r != i.parentNode &&
              (s.children("tfoot").detach(), s.append(i)),
            (t.aaSorting = []),
            (t.aaSortingFixed = []),
            tt(t),
            W(d).removeClass(t.asStripeClasses.join(" ")),
            W("th, td", l).removeClass(
              a.sSortable +
                " " +
                a.sSortableAsc +
                " " +
                a.sSortableDesc +
                " " +
                a.sSortableNone
            ),
            t.bJUI &&
              (W(
                "th span." + a.sSortIcon + ", td span." + a.sSortIcon,
                l
              ).detach(),
              W("th, td", l).each(function () {
                var e = W("div." + a.sSortJUIWrapper, this);
                W(this).append(e.contents()), e.detach();
              })),
            u.children().detach(),
            u.append(d);
          var f = h ? "remove" : "detach";
          s[f](),
            c[f](),
            !h &&
              e &&
              (e.insertBefore(r, t.nTableReinsertBefore),
              s.css("width", t.sDestroyWidth).removeClass(a.sTable),
              (n = t.asDestroyStripes.length) &&
                u.children().each(function (e) {
                  W(this).addClass(t.asDestroyStripes[e % n]);
                }));
          var p = W.inArray(t, L.settings);
          -1 !== p && L.settings.splice(p, 1);
        })
      );
    }),
    W.each(["column", "row", "cell"], function (e, s) {
      t(s + "s().every()", function (o) {
        var l = this.selector.opts,
          i = this;
        return this.iterator(s, function (e, t, n, a, r) {
          o.call(
            i[s](t, "cell" === s ? n : l, "cell" === s ? l : J),
            t,
            n,
            a,
            r
          );
        });
      });
    }),
    t("i18n()", function (e, t, n) {
      var a = this.context[0],
        r = Y(e)(a.oLanguage);
      return (
        r === J && (r = t),
        n !== J && W.isPlainObject(r) && (r = r[n] !== J ? r[n] : r._),
        r.replace("%d", n)
      );
    }),
    (L.version = "1.10.12"),
    (L.settings = []),
    (L.models = {}),
    (L.models.oSearch = {
      bCaseInsensitive: !0,
      sSearch: "",
      bRegex: !1,
      bSmart: !0,
    }),
    (L.models.oRow = {
      nTr: null,
      anCells: null,
      _aData: [],
      _aSortData: null,
      _aFilterData: null,
      _sFilterRow: null,
      _sRowStripe: "",
      src: null,
      idx: -1,
    }),
    (L.models.oColumn = {
      idx: null,
      aDataSort: null,
      asSorting: null,
      bSearchable: null,
      bSortable: null,
      bVisible: null,
      _sManualType: null,
      _bAttrSrc: !1,
      fnCreatedCell: null,
      fnGetData: null,
      fnSetData: null,
      mData: null,
      mRender: null,
      nTh: null,
      nTf: null,
      sClass: null,
      sContentPadding: null,
      sDefaultContent: null,
      sName: null,
      sSortDataType: "std",
      sSortingClass: null,
      sSortingClassJUI: null,
      sTitle: null,
      sType: null,
      sWidth: null,
      sWidthOrig: null,
    }),
    (L.defaults = {
      aaData: null,
      aaSorting: [[0, "asc"]],
      aaSortingFixed: [],
      ajax: null,
      aLengthMenu: [10, 25, 50, 100],
      aoColumns: null,
      aoColumnDefs: null,
      aoSearchCols: [],
      asStripeClasses: null,
      bAutoWidth: !0,
      bDeferRender: !1,
      bDestroy: !1,
      bFilter: !0,
      bInfo: !0,
      bJQueryUI: !1,
      bLengthChange: !0,
      bPaginate: !0,
      bProcessing: !1,
      bRetrieve: !1,
      bScrollCollapse: !1,
      bServerSide: !1,
      bSort: !0,
      bSortMulti: !0,
      bSortCellsTop: !1,
      bSortClasses: !0,
      bStateSave: !1,
      fnCreatedRow: null,
      fnDrawCallback: null,
      fnFooterCallback: null,
      fnFormatNumber: function (e) {
        return e
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, this.oLanguage.sThousands);
      },
      fnHeaderCallback: null,
      fnInfoCallback: null,
      fnInitComplete: null,
      fnPreDrawCallback: null,
      fnRowCallback: null,
      fnServerData: null,
      fnServerParams: null,
      fnStateLoadCallback: function (e) {
        try {
          return JSON.parse(
            (-1 === e.iStateDuration ? sessionStorage : localStorage).getItem(
              "DataTables_" + e.sInstance + "_" + location.pathname
            )
          );
        } catch (e) {}
      },
      fnStateLoadParams: null,
      fnStateLoaded: null,
      fnStateSaveCallback: function (e, t) {
        try {
          (-1 === e.iStateDuration ? sessionStorage : localStorage).setItem(
            "DataTables_" + e.sInstance + "_" + location.pathname,
            JSON.stringify(t)
          );
        } catch (e) {}
      },
      fnStateSaveParams: null,
      iStateDuration: 7200,
      iDeferLoading: null,
      iDisplayLength: 10,
      iDisplayStart: 0,
      iTabIndex: 0,
      oClasses: {},
      oLanguage: {
        oAria: {
          sSortAscending: ": activate to sort column ascending",
          sSortDescending: ": activate to sort column descending",
        },
        oPaginate: {
          sFirst: "First",
          sLast: "Last",
          sNext: "Next",
          sPrevious: "Previous",
        },
        sEmptyTable: "No data available in table",
        sInfo: "Showing _START_ to _END_ of _TOTAL_ entries",
        sInfoEmpty: "Showing 0 to 0 of 0 entries",
        sInfoFiltered: "(filtered from _MAX_ total entries)",
        sInfoPostFix: "",
        sDecimal: "",
        sThousands: ",",
        sLengthMenu: "Show _MENU_ entries",
        sLoadingRecords: "Loading...",
        sProcessing: "Processing...",
        sSearch: "Search:",
        sSearchPlaceholder: "",
        sUrl: "",
        sZeroRecords: "No matching records found",
      },
      oSearch: W.extend({}, L.models.oSearch),
      sAjaxDataProp: "data",
      sAjaxSource: null,
      sDom: "lfrtip",
      searchDelay: null,
      sPaginationType: "simple_numbers",
      sScrollX: "",
      sScrollXInner: "",
      sScrollY: "",
      sServerMethod: "GET",
      renderer: null,
      rowId: "DT_RowId",
    }),
    x(L.defaults),
    (L.defaults.column = {
      aDataSort: null,
      iDataSort: -1,
      asSorting: ["asc", "desc"],
      bSearchable: !0,
      bSortable: !0,
      bVisible: !0,
      fnCreatedCell: null,
      mData: null,
      mRender: null,
      sCellType: "td",
      sClass: "",
      sContentPadding: "",
      sDefaultContent: null,
      sName: "",
      sSortDataType: "std",
      sTitle: null,
      sType: null,
      sWidth: null,
    }),
    x(L.defaults.column),
    (L.models.oSettings = {
      oFeatures: {
        bAutoWidth: null,
        bDeferRender: null,
        bFilter: null,
        bInfo: null,
        bLengthChange: null,
        bPaginate: null,
        bProcessing: null,
        bServerSide: null,
        bSort: null,
        bSortMulti: null,
        bSortClasses: null,
        bStateSave: null,
      },
      oScroll: {
        bCollapse: null,
        iBarWidth: 0,
        sX: null,
        sXInner: null,
        sY: null,
      },
      oLanguage: { fnInfoCallback: null },
      oBrowser: {
        bScrollOversize: !1,
        bScrollbarLeft: !1,
        bBounding: !1,
        barWidth: 0,
      },
      ajax: null,
      aanFeatures: [],
      aoData: [],
      aiDisplay: [],
      aiDisplayMaster: [],
      aIds: {},
      aoColumns: [],
      aoHeader: [],
      aoFooter: [],
      oPreviousSearch: {},
      aoPreSearchCols: [],
      aaSorting: null,
      aaSortingFixed: [],
      asStripeClasses: null,
      asDestroyStripes: [],
      sDestroyWidth: 0,
      aoRowCallback: [],
      aoHeaderCallback: [],
      aoFooterCallback: [],
      aoDrawCallback: [],
      aoRowCreatedCallback: [],
      aoPreDrawCallback: [],
      aoInitComplete: [],
      aoStateSaveParams: [],
      aoStateLoadParams: [],
      aoStateLoaded: [],
      sTableId: "",
      nTable: null,
      nTHead: null,
      nTFoot: null,
      nTBody: null,
      nTableWrapper: null,
      bDeferLoading: !1,
      bInitialised: !1,
      aoOpenRows: [],
      sDom: null,
      searchDelay: null,
      sPaginationType: "two_button",
      iStateDuration: 0,
      aoStateSave: [],
      aoStateLoad: [],
      oSavedState: null,
      oLoadedState: null,
      sAjaxSource: null,
      sAjaxDataProp: null,
      bAjaxDataGet: !0,
      jqXHR: null,
      json: J,
      oAjaxData: J,
      fnServerData: null,
      aoServerParams: [],
      sServerMethod: null,
      fnFormatNumber: null,
      aLengthMenu: null,
      iDraw: 0,
      bDrawing: !1,
      iDrawError: -1,
      _iDisplayLength: 10,
      _iDisplayStart: 0,
      _iRecordsTotal: 0,
      _iRecordsDisplay: 0,
      bJUI: null,
      oClasses: {},
      bFiltered: !1,
      bSorted: !1,
      bSortCellsTop: null,
      oInit: null,
      aoDestroyCallback: [],
      fnRecordsTotal: function () {
        return "ssp" == ht(this)
          ? +this._iRecordsTotal
          : this.aiDisplayMaster.length;
      },
      fnRecordsDisplay: function () {
        return "ssp" == ht(this)
          ? +this._iRecordsDisplay
          : this.aiDisplay.length;
      },
      fnDisplayEnd: function () {
        var e = this._iDisplayLength,
          t = this._iDisplayStart,
          n = t + e,
          a = this.aiDisplay.length,
          r = this.oFeatures,
          o = r.bPaginate;
        return r.bServerSide
          ? !1 === o || -1 === e
            ? t + a
            : Math.min(t + e, this._iRecordsDisplay)
          : !o || a < n || -1 === e
          ? a
          : n;
      },
      oInstance: null,
      sInstance: null,
      iTabIndex: 0,
      nScrollHead: null,
      nScrollFoot: null,
      aLastSort: [],
      oPlugins: {},
      rowIdFn: null,
      rowId: null,
    }),
    (L.ext = g =
      {
        buttons: {},
        classes: {},
        build: "bs/dt-1.10.12/b-html5-1.2.1",
        errMode: "alert",
        feature: [],
        search: [],
        selector: { cell: [], column: [], row: [] },
        internal: {},
        legacy: { ajax: null },
        pager: {},
        renderer: { pageButton: {}, header: {} },
        order: {},
        type: { detect: [], search: {}, order: {} },
        _unique: 0,
        fnVersionCheck: L.fnVersionCheck,
        iApiIndex: 0,
        oJUIClasses: {},
        sVersion: L.version,
      }),
    W.extend(g, {
      afnFiltering: g.search,
      aTypes: g.type.detect,
      ofnSearch: g.type.search,
      oSort: g.type.order,
      afnSortData: g.order,
      aoFeatures: g.feature,
      oApi: g.internal,
      oStdClasses: g.classes,
      oPagination: g.pager,
    }),
    W.extend(L.ext.classes, {
      sTable: "dataTable",
      sNoFooter: "no-footer",
      sPageButton: "paginate_button",
      sPageButtonActive: "current",
      sPageButtonDisabled: "disabled",
      sStripeOdd: "odd",
      sStripeEven: "even",
      sRowEmpty: "dataTables_empty",
      sWrapper: "dataTables_wrapper",
      sFilter: "dataTables_filter",
      sInfo: "dataTables_info",
      sPaging: "dataTables_paginate paging_",
      sLength: "dataTables_length",
      sProcessing: "dataTables_processing",
      sSortAsc: "sorting_asc",
      sSortDesc: "sorting_desc",
      sSortable: "sorting",
      sSortableAsc: "sorting_asc_disabled",
      sSortableDesc: "sorting_desc_disabled",
      sSortableNone: "sorting_disabled",
      sSortColumn: "sorting_",
      sFilterInput: "",
      sLengthSelect: "",
      sScrollWrapper: "dataTables_scroll",
      sScrollHead: "dataTables_scrollHead",
      sScrollHeadInner: "dataTables_scrollHeadInner",
      sScrollBody: "dataTables_scrollBody",
      sScrollFoot: "dataTables_scrollFoot",
      sScrollFootInner: "dataTables_scrollFootInner",
      sHeaderTH: "",
      sFooterTH: "",
      sSortJUIAsc: "",
      sSortJUIDesc: "",
      sSortJUI: "",
      sSortJUIAscAllowed: "",
      sSortJUIDescAllowed: "",
      sSortJUIWrapper: "",
      sSortIcon: "",
      sJUIHeader: "",
      sJUIFooter: "",
    }),
    (Rt = "ui-state-default"),
    (Lt = "css_right ui-icon ui-icon-"),
    (Pt = "fg-toolbar ui-toolbar ui-widget-header ui-helper-clearfix"),
    W.extend(L.ext.oJUIClasses, L.ext.classes, {
      sPageButton: "fg-button ui-button " + Rt,
      sPageButtonActive: "ui-state-disabled",
      sPageButtonDisabled: "ui-state-disabled",
      sPaging:
        "dataTables_paginate fg-buttonset ui-buttonset fg-buttonset-multi ui-buttonset-multi paging_",
      sSortAsc: Rt + " sorting_asc",
      sSortDesc: Rt + " sorting_desc",
      sSortable: Rt + " sorting",
      sSortableAsc: Rt + " sorting_asc_disabled",
      sSortableDesc: Rt + " sorting_desc_disabled",
      sSortableNone: Rt + " sorting_disabled",
      sSortJUIAsc: Lt + "triangle-1-n",
      sSortJUIDesc: Lt + "triangle-1-s",
      sSortJUI: Lt + "carat-2-n-s",
      sSortJUIAscAllowed: Lt + "carat-1-n",
      sSortJUIDescAllowed: Lt + "carat-1-s",
      sSortJUIWrapper: "DataTables_sort_wrapper",
      sSortIcon: "DataTables_sort_icon",
      sScrollHead: "dataTables_scrollHead " + Rt,
      sScrollFoot: "dataTables_scrollFoot " + Rt,
      sHeaderTH: Rt,
      sFooterTH: Rt,
      sJUIHeader: Pt + " ui-corner-tl ui-corner-tr",
      sJUIFooter: Pt + " ui-corner-bl ui-corner-br",
    });
  var kt = L.ext.pager;
  function jt(e, t) {
    var n = [],
      a = kt.numbers_length,
      r = Math.floor(a / 2);
    return (
      t <= a
        ? (n = h(0, t))
        : e <= r
        ? ((n = h(0, a - 2)).push("ellipsis"), n.push(t - 1))
        : (t - 1 - r <= e
            ? (n = h(t - (a - 2), t)).splice(0, 0, "ellipsis")
            : ((n = h(e - r + 2, e + r - 1)).push("ellipsis"),
              n.push(t - 1),
              n.splice(0, 0, "ellipsis")),
          n.splice(0, 0, 0)),
      (n.DT_el = "span"),
      n
    );
  }
  W.extend(kt, {
    simple: function (e, t) {
      return ["previous", "next"];
    },
    full: function (e, t) {
      return ["first", "previous", "next", "last"];
    },
    numbers: function (e, t) {
      return [jt(e, t)];
    },
    simple_numbers: function (e, t) {
      return ["previous", jt(e, t), "next"];
    },
    full_numbers: function (e, t) {
      return ["first", "previous", jt(e, t), "next", "last"];
    },
    _numbers: jt,
    numbers_length: 7,
  }),
    W.extend(!0, L.ext.renderer, {
      pageButton: {
        _: function (i, e, s, t, u, c) {
          var d,
            f,
            n,
            p = i.oClasses,
            h = i.oLanguage.oPaginate,
            g = i.oLanguage.oAria.paginate || {},
            b = 0,
            m = function (e, t) {
              for (
                var n,
                  a = function (e) {
                    Ne(i, e.data.action, !0);
                  },
                  r = 0,
                  o = t.length;
                r < o;
                r++
              )
                if (((n = t[r]), W.isArray(n))) {
                  var l = W("<" + (n.DT_el || "div") + "/>").appendTo(e);
                  m(l, n);
                } else {
                  switch (((d = null), (f = ""), n)) {
                    case "ellipsis":
                      e.append('<span class="ellipsis">&#x2026;</span>');
                      break;
                    case "first":
                      (d = h.sFirst),
                        (f = n + (0 < u ? "" : " " + p.sPageButtonDisabled));
                      break;
                    case "previous":
                      (d = h.sPrevious),
                        (f = n + (0 < u ? "" : " " + p.sPageButtonDisabled));
                      break;
                    case "next":
                      (d = h.sNext),
                        (f =
                          n + (u < c - 1 ? "" : " " + p.sPageButtonDisabled));
                      break;
                    case "last":
                      (d = h.sLast),
                        (f =
                          n + (u < c - 1 ? "" : " " + p.sPageButtonDisabled));
                      break;
                    default:
                      (d = n + 1), (f = u === n ? p.sPageButtonActive : "");
                  }
                  null !== d &&
                    (ut(
                      W("<a>", {
                        class: p.sPageButton + " " + f,
                        "aria-controls": i.sTableId,
                        "aria-label": g[n],
                        "data-dt-idx": b,
                        tabindex: i.iTabIndex,
                        id:
                          0 === s && "string" == typeof n
                            ? i.sTableId + "_" + n
                            : null,
                      })
                        .html(d)
                        .appendTo(e),
                      { action: n },
                      a
                    ),
                    b++);
                }
            };
          try {
            n = W(e).find(y.activeElement).data("dt-idx");
          } catch (e) {}
          m(W(e).empty(), t),
            n &&
              W(e)
                .find("[data-dt-idx=" + n + "]")
                .focus();
        },
      },
    }),
    W.extend(L.ext.type.detect, [
      function (e, t) {
        var n = t.oLanguage.sDecimal;
        return l(e, n) ? "num" + n : null;
      },
      function (e, t) {
        if (e && !(e instanceof Date) && (!u.test(e) || !c.test(e)))
          return null;
        var n = Date.parse(e);
        return (null !== n && !isNaN(n)) || r(e) ? "date" : null;
      },
      function (e, t) {
        var n = t.oLanguage.sDecimal;
        return l(e, n, !0) ? "num-fmt" + n : null;
      },
      function (e, t) {
        var n = t.oLanguage.sDecimal;
        return a(e, n) ? "html-num" + n : null;
      },
      function (e, t) {
        var n = t.oLanguage.sDecimal;
        return a(e, n, !0) ? "html-num-fmt" + n : null;
      },
      function (e, t) {
        return r(e) || ("string" == typeof e && -1 !== e.indexOf("<"))
          ? "html"
          : null;
      },
    ]),
    W.extend(L.ext.type.search, {
      html: function (e) {
        return r(e)
          ? e
          : "string" == typeof e
          ? e.replace(i, " ").replace(s, "")
          : "";
      },
      string: function (e) {
        return !r(e) && "string" == typeof e ? e.replace(i, " ") : e;
      },
    });
  var Bt = function (e, t, n, a) {
    return 0 === e || (e && "-" !== e)
      ? (t && (e = o(e, t)),
        e.replace && (n && (e = e.replace(n, "")), a && (e = e.replace(a, ""))),
        +e)
      : -1 / 0;
  };
  function Ot(n) {
    W.each(
      {
        num: function (e) {
          return Bt(e, n);
        },
        "num-fmt": function (e) {
          return Bt(e, n, f);
        },
        "html-num": function (e) {
          return Bt(e, n, s);
        },
        "html-num-fmt": function (e) {
          return Bt(e, n, s, f);
        },
      },
      function (e, t) {
        (g.type.order[e + n + "-pre"] = t),
          e.match(/^html\-/) && (g.type.search[e + n] = g.type.search.html);
      }
    );
  }
  W.extend(g.type.order, {
    "date-pre": function (e) {
      return Date.parse(e) || 0;
    },
    "html-pre": function (e) {
      return r(e)
        ? ""
        : e.replace
        ? e.replace(/<.*?>/g, "").toLowerCase()
        : e + "";
    },
    "string-pre": function (e) {
      return r(e)
        ? ""
        : "string" == typeof e
        ? e.toLowerCase()
        : e.toString
        ? e.toString()
        : "";
    },
    "string-asc": function (e, t) {
      return e < t ? -1 : t < e ? 1 : 0;
    },
    "string-desc": function (e, t) {
      return e < t ? 1 : t < e ? -1 : 0;
    },
  }),
    Ot(""),
    W.extend(!0, L.ext.renderer, {
      header: {
        _: function (o, l, i, s) {
          W(o.nTable).on("order.dt.DT", function (e, t, n, a) {
            var r;
            o === t &&
              ((r = i.idx),
              l
                .removeClass(
                  i.sSortingClass + " " + s.sSortAsc + " " + s.sSortDesc
                )
                .addClass(
                  "asc" == a[r]
                    ? s.sSortAsc
                    : "desc" == a[r]
                    ? s.sSortDesc
                    : i.sSortingClass
                ));
          });
        },
        jqueryui: function (o, l, i, s) {
          W("<div/>")
            .addClass(s.sSortJUIWrapper)
            .append(l.contents())
            .append(
              W("<span/>").addClass(s.sSortIcon + " " + i.sSortingClassJUI)
            )
            .appendTo(l),
            W(o.nTable).on("order.dt.DT", function (e, t, n, a) {
              var r;
              o === t &&
                ((r = i.idx),
                l
                  .removeClass(s.sSortAsc + " " + s.sSortDesc)
                  .addClass(
                    "asc" == a[r]
                      ? s.sSortAsc
                      : "desc" == a[r]
                      ? s.sSortDesc
                      : i.sSortingClass
                  ),
                l
                  .find("span." + s.sSortIcon)
                  .removeClass(
                    s.sSortJUIAsc +
                      " " +
                      s.sSortJUIDesc +
                      " " +
                      s.sSortJUI +
                      " " +
                      s.sSortJUIAscAllowed +
                      " " +
                      s.sSortJUIDescAllowed
                  )
                  .addClass(
                    "asc" == a[r]
                      ? s.sSortJUIAsc
                      : "desc" == a[r]
                      ? s.sSortJUIDesc
                      : i.sSortingClassJUI
                  ));
            });
        },
      },
    });
  function Nt(e) {
    return "string" == typeof e
      ? e.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      : e;
  }
  function Ht(t) {
    return function () {
      var e = [ot(this[L.ext.iApiIndex])].concat(
        Array.prototype.slice.call(arguments)
      );
      return L.ext.internal[t].apply(this, e);
    };
  }
  return (
    (L.render = {
      number: function (o, l, i, s, u) {
        return {
          display: function (e) {
            if ("number" != typeof e && "string" != typeof e) return e;
            var t = e < 0 ? "-" : "",
              n = parseFloat(e);
            if (isNaN(n)) return Nt(e);
            e = Math.abs(n);
            var a = parseInt(e, 10),
              r = i ? l + (e - a).toFixed(i).substring(2) : "";
            return (
              t +
              (s || "") +
              a.toString().replace(/\B(?=(\d{3})+(?!\d))/g, o) +
              r +
              (u || "")
            );
          },
        };
      },
      text: function () {
        return { display: Nt };
      },
    }),
    W.extend(L.ext.internal, {
      _fnExternApiFunc: Ht,
      _fnBuildAjax: fe,
      _fnAjaxUpdate: pe,
      _fnAjaxParameters: he,
      _fnAjaxUpdateDraw: ge,
      _fnAjaxDataSrc: be,
      _fnAddColumn: N,
      _fnColumnOptions: H,
      _fnAdjustColumnSizing: V,
      _fnVisibleToColumnIndex: X,
      _fnColumnIndexToVisible: I,
      _fnVisbleColumns: A,
      _fnGetColumns: R,
      _fnColumnTypes: _,
      _fnApplyColumnDefs: E,
      _fnHungarianMap: x,
      _fnCamelToHungarian: P,
      _fnLanguageCompat: k,
      _fnBrowserDetect: O,
      _fnAddData: M,
      _fnAddTr: U,
      _fnNodeToDataIndex: function (e, t) {
        return t._DT_RowIndex !== J ? t._DT_RowIndex : null;
      },
      _fnNodeToColumnIndex: function (e, t, n) {
        return W.inArray(n, e.aoData[t].anCells);
      },
      _fnGetCellData: T,
      _fnSetCellData: C,
      _fnSplitObjNotation: $,
      _fnGetObjectDataFn: Y,
      _fnSetObjectDataFn: Z,
      _fnGetDataMaster: Q,
      _fnClearTable: K,
      _fnDeleteIndex: ee,
      _fnInvalidate: te,
      _fnGetRowElements: ne,
      _fnCreateTr: ae,
      _fnBuildHead: oe,
      _fnDrawHead: le,
      _fnDraw: ie,
      _fnReDraw: se,
      _fnAddOptionsHtml: ue,
      _fnDetectHeader: ce,
      _fnGetUniqueThs: de,
      _fnFeatureHtmlFilter: me,
      _fnFilterComplete: ye,
      _fnFilterCustom: ve,
      _fnFilterColumn: Se,
      _fnFilter: xe,
      _fnFilterCreateSearch: De,
      _fnEscapeRegex: we,
      _fnFilterData: Te,
      _fnFeatureHtmlInfo: Ae,
      _fnUpdateInfo: Re,
      _fnInfoMacros: Le,
      _fnInitialise: Pe,
      _fnInitComplete: ke,
      _fnLengthChange: je,
      _fnFeatureHtmlLength: Be,
      _fnFeatureHtmlPaginate: Oe,
      _fnPageChange: Ne,
      _fnFeatureHtmlProcessing: He,
      _fnProcessingDisplay: Ee,
      _fnFeatureHtmlTable: Me,
      _fnScrollDraw: Ue,
      _fnApplyToChildren: We,
      _fnCalculateColumnWidths: ze,
      _fnThrottle: Ve,
      _fnConvertToWidth: Xe,
      _fnGetWidestNode: qe,
      _fnGetMaxLenString: Ge,
      _fnStringToCss: $e,
      _fnSortFlatten: Ye,
      _fnSort: Ze,
      _fnSortAria: Qe,
      _fnSortListener: Ke,
      _fnSortAttachListener: et,
      _fnSortingClasses: tt,
      _fnSortData: nt,
      _fnSaveState: at,
      _fnLoadState: rt,
      _fnSettingsFromNode: ot,
      _fnLog: lt,
      _fnMap: it,
      _fnBindAction: ut,
      _fnCallbackReg: ct,
      _fnCallbackFire: dt,
      _fnLengthOverflow: ft,
      _fnRenderer: pt,
      _fnDataSource: ht,
      _fnRowAttributes: re,
      _fnCalculateEnd: function () {},
    }),
    (((W.fn.dataTable = L).$ = W).fn.dataTableSettings = L.settings),
    (W.fn.dataTableExt = L.ext),
    (W.fn.DataTable = function (e) {
      return W(this).dataTable(e).api();
    }),
    W.each(L, function (e, t) {
      W.fn.DataTable[e] = t;
    }),
    W.fn.dataTable
  );
}),
  (function (n) {
    "function" == typeof define && define.amd
      ? define(["jquery", "datatables.net"], function (e) {
          return n(e, window, document);
        })
      : "object" == typeof exports
      ? (module.exports = function (e, t) {
          return (
            (e = e || window),
            (t && t.fn.dataTable) || (t = require("datatables.net")(e, t).$),
            n(t, 0, e.document)
          );
        })
      : n(jQuery, window, document);
  })(function (v, e, a, t) {
    "use strict";
    var r = v.fn.dataTable;
    return (
      v.extend(!0, r.defaults, {
        dom: "<'row'<'col-sm-6'l><'col-sm-6'f>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",
        renderer: "bootstrap",
      }),
      v.extend(r.ext.classes, {
        sWrapper: "dataTables_wrapper form-inline dt-bootstrap",
        sFilterInput: "form-control input-sm",
        sLengthSelect: "form-control input-sm",
        sProcessing: "dataTables_processing panel panel-default",
      }),
      (r.ext.renderer.pageButton.bootstrap = function (i, e, s, t, u, c) {
        var d,
          f,
          n,
          p = new r.Api(i),
          h = i.oClasses,
          g = i.oLanguage.oPaginate,
          b = i.oLanguage.oAria.paginate || {},
          m = 0,
          y = function (e, t) {
            for (
              var n,
                a,
                r = function (e) {
                  e.preventDefault(),
                    v(e.currentTarget).hasClass("disabled") ||
                      p.page() == e.data.action ||
                      p.page(e.data.action).draw("page");
                },
                o = 0,
                l = t.length;
              o < l;
              o++
            )
              if (((a = t[o]), v.isArray(a))) y(e, a);
              else {
                switch (((f = d = ""), a)) {
                  case "ellipsis":
                    (d = "&#x2026;"), (f = "disabled");
                    break;
                  case "first":
                    (d = g.sFirst), (f = a + (0 < u ? "" : " disabled"));
                    break;
                  case "previous":
                    (d = g.sPrevious), (f = a + (0 < u ? "" : " disabled"));
                    break;
                  case "next":
                    (d = g.sNext), (f = a + (u < c - 1 ? "" : " disabled"));
                    break;
                  case "last":
                    (d = g.sLast), (f = a + (u < c - 1 ? "" : " disabled"));
                    break;
                  default:
                    (d = a + 1), (f = u === a ? "active" : "");
                }
                d &&
                  ((n = v("<li>", {
                    class: h.sPageButton + " " + f,
                    id:
                      0 === s && "string" == typeof a
                        ? i.sTableId + "_" + a
                        : null,
                  })
                    .append(
                      v("<a>", {
                        href: "#",
                        "aria-controls": i.sTableId,
                        "aria-label": b[a],
                        "data-dt-idx": m,
                        tabindex: i.iTabIndex,
                      }).html(d)
                    )
                    .appendTo(e)),
                  i.oApi._fnBindAction(n, { action: a }, r),
                  m++);
              }
          };
        try {
          n = v(e).find(a.activeElement).data("dt-idx");
        } catch (e) {}
        y(v(e).empty().html('<ul class="pagination"/>').children("ul"), t),
          n &&
            v(e)
              .find("[data-dt-idx=" + n + "]")
              .focus();
      }),
      r
    );
  }),
  (function (r) {
    "function" == typeof define && define.amd
      ? define(
          ["jquery", "datatables.net", "datatables.net-buttons"],
          function (e) {
            return r(e, window, document);
          }
        )
      : "object" == typeof exports
      ? (module.exports = function (e, t, n, a) {
          return (
            (e = e || window),
            (t && t.fn.dataTable) || (t = require("datatables.net")(e, t).$),
            t.fn.dataTable.Buttons || require("datatables.net-buttons")(e, t),
            r(t, e, e.document, n, a)
          );
        })
      : r(jQuery, window, document);
  })(function (D, e, d, w, f, _) {
    "use strict";
    var t = D.fn.dataTable;
    w === _ && (w = e.JSZip), f === _ && (f = e.pdfMake);
    var I = (function (p) {
      if (
        "undefined" == typeof navigator ||
        !/MSIE [1-9]\./.test(navigator.userAgent)
      ) {
        var e = p.document,
          h = function () {
            return p.URL || p.webkitURL || p;
          },
          g = e.createElementNS("http://www.w3.org/1999/xhtml", "a"),
          b = "download" in g,
          m = /Version\/[\d\.]+.*Safari/.test(navigator.userAgent),
          y = p.webkitRequestFileSystem,
          v = p.requestFileSystem || y || p.mozRequestFileSystem,
          S = "application/octet-stream",
          x = 0,
          D = function (e) {
            setTimeout(function () {
              "string" == typeof e ? h().revokeObjectURL(e) : e.remove();
            }, 4e4);
          },
          w = function (e, t, n) {
            for (var a = (t = [].concat(t)).length; a--; ) {
              var r = e["on" + t[a]];
              if ("function" == typeof r)
                try {
                  r.call(e, n || e);
                } catch (e) {
                  !(function (e) {
                    (p.setImmediate || p.setTimeout)(function () {
                      throw e;
                    }, 0);
                  })(e);
                }
            }
          },
          I = function (e) {
            return /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(
              e.type
            )
              ? new Blob(["\ufeff", e], { type: e.type })
              : e;
          },
          a = function (a, n, e) {
            e || (a = I(a));
            function r() {
              w(u, "writestart progress write writeend".split(" "));
            }
            function o() {
              if (s && m && "undefined" != typeof FileReader) {
                var t = new FileReader();
                return (
                  (t.onloadend = function () {
                    var e = t.result;
                    (s.location.href =
                      "data:attachment/file" + e.slice(e.search(/[,;]/))),
                      (u.readyState = u.DONE),
                      r();
                  }),
                  t.readAsDataURL(a),
                  void (u.readyState = u.INIT)
                );
              }
              (!d && i) || (i = h().createObjectURL(a)),
                s
                  ? (s.location.href = i)
                  : p.open(i, "_blank") === _ && m && (p.location.href = i),
                (u.readyState = u.DONE),
                r(),
                D(i);
            }
            function l(e) {
              return function () {
                if (u.readyState !== u.DONE) return e.apply(this, arguments);
              };
            }
            var i,
              s,
              t,
              u = this,
              c = a.type,
              d = !1,
              f = { create: !0, exclusive: !1 };
            if (((u.readyState = u.INIT), (n = n || "download"), b))
              return (
                (i = h().createObjectURL(a)),
                void setTimeout(function () {
                  var e, t;
                  (g.href = i),
                    (g.download = n),
                    (e = g),
                    (t = new MouseEvent("click")),
                    e.dispatchEvent(t),
                    r(),
                    D(i),
                    (u.readyState = u.DONE);
                })
              );
            p.chrome &&
              c &&
              c !== S &&
              ((t = a.slice || a.webkitSlice),
              (a = t.call(a, 0, a.size, S)),
              (d = !0)),
              y && "download" !== n && (n += ".download"),
              (c !== S && !y) || (s = p),
              v
                ? ((x += a.size),
                  v(
                    p.TEMPORARY,
                    x,
                    l(function (e) {
                      e.root.getDirectory(
                        "saved",
                        f,
                        l(function (e) {
                          function t() {
                            e.getFile(
                              n,
                              f,
                              l(function (n) {
                                n.createWriter(
                                  l(function (t) {
                                    (t.onwriteend = function (e) {
                                      (s.location.href = n.toURL()),
                                        (u.readyState = u.DONE),
                                        w(u, "writeend", e),
                                        D(n);
                                    }),
                                      (t.onerror = function () {
                                        var e = t.error;
                                        e.code !== e.ABORT_ERR && o();
                                      }),
                                      "writestart progress write abort"
                                        .split(" ")
                                        .forEach(function (e) {
                                          t["on" + e] = u["on" + e];
                                        }),
                                      t.write(a),
                                      (u.abort = function () {
                                        t.abort(), (u.readyState = u.DONE);
                                      }),
                                      (u.readyState = u.WRITING);
                                  }),
                                  o
                                );
                              }),
                              o
                            );
                          }
                          e.getFile(
                            n,
                            { create: !1 },
                            l(function (e) {
                              e.remove(), t();
                            }),
                            l(function (e) {
                              (e.code === e.NOT_FOUND_ERR ? t : o)();
                            })
                          );
                        }),
                        o
                      );
                    }),
                    o
                  ))
                : o();
          },
          t = a.prototype;
        return "undefined" != typeof navigator && navigator.msSaveOrOpenBlob
          ? function (e, t, n) {
              return (
                n || (e = I(e)), navigator.msSaveOrOpenBlob(e, t || "download")
              );
            }
          : ((t.abort = function () {
              (this.readyState = this.DONE), w(this, "abort");
            }),
            (t.readyState = t.INIT = 0),
            (t.WRITING = 1),
            (t.DONE = 2),
            (t.error =
              t.onwritestart =
              t.onprogress =
              t.onwrite =
              t.onabort =
              t.onerror =
              t.onwriteend =
                null),
            function (e, t, n) {
              return new a(e, t, n);
            });
      }
    })(
      ("undefined" != typeof self && self) ||
        (void 0 !== e && e) ||
        this.content
    );
    t.fileSave = I;
    function T(e, t) {
      var n =
        "*" === e.filename && "*" !== e.title && e.title !== _
          ? e.title
          : e.filename;
      return (
        "function" == typeof n && (n = n()),
        -1 !== n.indexOf("*") &&
          (n = D.trim(n.replace("*", D("title").text()))),
        (n = n.replace(/[^a-zA-Z0-9_\u00A1-\uFFFF\.,\-_ !\(\)]/g, "")),
        t === _ || !0 === t ? n + e.extension : n
      );
    }
    function h(e) {
      return e.newline
        ? e.newline
        : navigator.userAgent.match(/Windows/)
        ? "\r\n"
        : "\n";
    }
    function p(e, t) {
      for (
        var n = h(t),
          a = e.buttons.exportData(t.exportOptions),
          r = t.fieldBoundary,
          o = t.fieldSeparator,
          l = new RegExp(r, "g"),
          i = t.escapeChar !== _ ? t.escapeChar : "\\",
          s = function (e) {
            for (var t = "", n = 0, a = e.length; n < a; n++)
              0 < n && (t += o),
                (t += r ? r + ("" + e[n]).replace(l, i + r) + r : e[n]);
            return t;
          },
          u = t.header ? s(a.header) + n : "",
          c = t.footer && a.footer ? n + s(a.footer) : "",
          d = [],
          f = 0,
          p = a.body.length;
        f < p;
        f++
      )
        d.push(s(a.body[f]));
      return { str: u + d.join(n) + c, rows: d.length };
    }
    function g() {
      return (
        -1 !== navigator.userAgent.indexOf("Safari") &&
        -1 === navigator.userAgent.indexOf("Chrome") &&
        -1 === navigator.userAgent.indexOf("Opera")
      );
    }
    try {
      var C,
        F = new XMLSerializer();
    } catch (e) {}
    function A(e, t, n) {
      var a = e.createElement(t);
      return (
        n &&
          (n.attr && D(a).attr(n.attr),
          n.children &&
            D.each(n.children, function (e, t) {
              a.appendChild(t);
            }),
          n.text && a.appendChild(e.createTextNode(n.text))),
        a
      );
    }
    var R = {
      "_rels/.rels":
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      "xl/_rels/workbook.xml.rels":
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
      "[Content_Types].xml":
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml" /><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml" /><Default Extension="jpeg" ContentType="image/jpeg" /><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml" /><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml" /><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml" /></Types>',
      "xl/workbook.xml":
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><fileVersion appName="xl" lastEdited="5" lowestEdited="5" rupBuild="24816"/><workbookPr showInkAnnotation="0" autoCompressPictures="0"/><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="25600" windowHeight="19020" tabRatio="500"/></bookViews><sheets><sheet name="" sheetId="1" r:id="rId1"/></sheets></workbook>',
      "xl/worksheets/sheet1.xml":
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" mc:Ignorable="x14ac" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac"><sheetData/></worksheet>',
      "xl/styles.xml":
        '<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" mc:Ignorable="x14ac" xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac"><fonts count="5" x14ac:knownFonts="1"><font><sz val="11" /><name val="Calibri" /></font><font><sz val="11" /><name val="Calibri" /><color rgb="FFFFFFFF" /></font><font><sz val="11" /><name val="Calibri" /><b /></font><font><sz val="11" /><name val="Calibri" /><i /></font><font><sz val="11" /><name val="Calibri" /><u /></font></fonts><fills count="6"><fill><patternFill patternType="none" /></fill><fill/><fill><patternFill patternType="solid"><fgColor rgb="FFD9D9D9" /><bgColor indexed="64" /></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD99795" /><bgColor indexed="64" /></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="ffc6efce" /><bgColor indexed="64" /></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="ffc6cfef" /><bgColor indexed="64" /></patternFill></fill></fills><borders count="2"><border><left /><right /><top /><bottom /><diagonal /></border><border diagonalUp="false" diagonalDown="false"><left style="thin"><color auto="1" /></left><right style="thin"><color auto="1" /></right><top style="thin"><color auto="1" /></top><bottom style="thin"><color auto="1" /></bottom><diagonal /></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" /></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="0" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="2" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="2" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="2" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="4" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="5" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="5" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="5" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="5" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="5" borderId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="0" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="0" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0" /></cellStyles><dxfs count="0" /><tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4" /></styleSheet>',
    };
    return (
      (t.ext.buttons.copyHtml5 = {
        className: "buttons-copy buttons-html5",
        text: function (e) {
          return e.i18n("buttons.copy", "Copy");
        },
        action: function (e, t, n, a) {
          var r = p(t, a),
            o = r.str,
            l = D("<div/>").css({
              height: 1,
              width: 1,
              overflow: "hidden",
              position: "fixed",
              top: 0,
              left: 0,
            });
          a.customize && (o = a.customize(o, a));
          var i = D("<textarea readonly/>").val(o).appendTo(l);
          if (d.queryCommandSupported("copy")) {
            l.appendTo(t.table().container()), i[0].focus(), i[0].select();
            try {
              return (
                d.execCommand("copy"),
                l.remove(),
                void t.buttons.info(
                  t.i18n("buttons.copyTitle", "Copy to clipboard"),
                  t.i18n(
                    "buttons.copySuccess",
                    {
                      1: "Copied one row to clipboard",
                      _: "Copied %d rows to clipboard",
                    },
                    r.rows
                  ),
                  2e3
                )
              );
            } catch (e) {}
          }
          var s = D(
            "<span>" +
              t.i18n(
                "buttons.copyKeys",
                "Press <i>ctrl</i> or <i>⌘</i> + <i>C</i> to copy the table data<br>to your system clipboard.<br><br>To cancel, click this message or press escape."
              ) +
              "</span>"
          ).append(l);
          t.buttons.info(
            t.i18n("buttons.copyTitle", "Copy to clipboard"),
            s,
            0
          ),
            i[0].focus(),
            i[0].select();
          function u() {
            c.off("click.buttons-copy"),
              D(d).off(".buttons-copy"),
              t.buttons.info(!1);
          }
          var c = D(s).closest(".dt-button-info");
          c.on("click.buttons-copy", u),
            D(d)
              .on("keydown.buttons-copy", function (e) {
                27 === e.keyCode && u();
              })
              .on("copy.buttons-copy cut.buttons-copy", function () {
                u();
              });
        },
        exportOptions: {},
        fieldSeparator: "\t",
        fieldBoundary: "",
        header: !0,
        footer: !1,
      }),
      (t.ext.buttons.csvHtml5 = {
        className: "buttons-csv buttons-html5",
        available: function () {
          return e.FileReader !== _ && e.Blob;
        },
        text: function (e) {
          return e.i18n("buttons.csv", "CSV");
        },
        action: function (e, t, n, a) {
          var r = p(t, a).str,
            o = a.charset;
          a.customize && (r = a.customize(r, a)),
            (o =
              !1 !== o
                ? (o = o || d.characterSet || d.charset) && ";charset=" + o
                : ""),
            I(new Blob([r], { type: "text/csv" + o }), T(a));
        },
        filename: "*",
        extension: ".csv",
        exportOptions: {},
        fieldSeparator: ",",
        fieldBoundary: '"',
        escapeChar: '"',
        charset: null,
        header: !0,
        footer: !1,
      }),
      (t.ext.buttons.excelHtml5 = {
        className: "buttons-excel buttons-html5",
        available: function () {
          return e.FileReader !== _ && w !== _ && !g() && F;
        },
        text: function (e) {
          return e.i18n("buttons.excel", "Excel");
        },
        action: function (e, t, n, a) {
          function r(e) {
            var t = R[e];
            return D.parseXML(t);
          }
          function o(e) {
            i = A(d, "row", { attr: { r: (l = c + 1) } });
            for (var t = 0, n = e.length; t < n; t++) {
              var a,
                r,
                o =
                  (function (e) {
                    for (
                      var t = "A".charCodeAt(0),
                        n = "Z".charCodeAt(0) - t + 1,
                        a = "";
                      0 <= e;

                    )
                      (a = String.fromCharCode((e % n) + t) + a),
                        (e = Math.floor(e / n) - 1);
                    return a;
                  })(t) +
                  "" +
                  l;
              (null !== e[t] && e[t] !== _) || (e[t] = ""),
                (r =
                  "number" == typeof e[t] ||
                  (e[t].match &&
                    D.trim(e[t]).match(/^-?\d+(\.\d+)?$/) &&
                    !D.trim(e[t]).match(/^0\d+/))
                    ? A(d, "c", {
                        attr: { t: "n", r: o },
                        children: [A(d, "v", { text: e[t] })],
                      })
                    : ((a = e[t].replace
                        ? e[t]
                            .replace(/&(?!amp;)/g, "&amp;")
                            .replace(/</g, "&lt;")
                            .replace(/>/g, "&gt;")
                            .replace(
                              /[\x00-\x09\x0B\x0C\x0E-\x1F\x7F-\x9F]/g,
                              ""
                            )
                        : e[t]),
                      A(d, "c", {
                        attr: { t: "inlineStr", r: o },
                        children: {
                          row: A(d, "is", {
                            children: { row: A(d, "t", { text: a }) },
                          }),
                        },
                      }))),
                i.appendChild(r);
            }
            f.appendChild(i), c++;
          }
          var l,
            i,
            s,
            u,
            c = 0,
            d = r("xl/worksheets/sheet1.xml"),
            f = d.getElementsByTagName("sheetData")[0],
            p = {
              _rels: { ".rels": r("_rels/.rels") },
              xl: {
                _rels: { "workbook.xml.rels": r("xl/_rels/workbook.xml.rels") },
                "workbook.xml": r("xl/workbook.xml"),
                "styles.xml": r("xl/styles.xml"),
                worksheets: { "sheet1.xml": d },
              },
              "[Content_Types].xml": r("[Content_Types].xml"),
            },
            h = t.buttons.exportData(a.exportOptions);
          D("sheets sheet", p.xl["workbook.xml"]).attr(
            "name",
            ((u = "Sheet1"),
            (s = a).sheetName &&
              (u = s.sheetName.replace(/[\[\]\*\/\\\?\:]/g, "")),
            u)
          ),
            a.customizeData && a.customizeData(h),
            a.header && (o(h.header), D("row c", d).attr("s", "2"));
          for (var g = 0, b = h.body.length; g < b; g++) o(h.body[g]);
          a.footer &&
            h.footer &&
            (o(h.footer), D("row:last c", d).attr("s", "2"));
          var m = A(d, "cols");
          D("worksheet", d).prepend(m);
          for (var y = 0, v = h.header.length; y < v; y++)
            m.appendChild(
              A(d, "col", {
                attr: {
                  min: y + 1,
                  max: y + 1,
                  width: (function (e, t) {
                    var n,
                      a = e.header[t].length;
                    e.footer &&
                      e.footer[t].length > a &&
                      (a = e.footer[t].length);
                    for (
                      var r = 0, o = e.body.length;
                      r < o &&
                      (a < (n = e.body[r][t].toString().length) && (a = n),
                      !(40 < a));
                      r++
                    );
                    return 5 < a ? a : 5;
                  })(h, y),
                  customWidth: 1,
                },
              })
            );
          a.customize && a.customize(p);
          var S = new w(),
            x = {
              type: "blob",
              mimeType:
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            };
          !(function c(d, e) {
            C === _ &&
              (C =
                -1 ===
                F.serializeToString(
                  D.parseXML(R["xl/worksheets/sheet1.xml"])
                ).indexOf("xmlns:r")),
              D.each(e, function (e, t) {
                if (D.isPlainObject(t)) c(d.folder(e), t);
                else {
                  if (C) {
                    for (
                      var n,
                        a = t.childNodes[0],
                        r = [],
                        o = a.attributes.length - 1;
                      0 <= o;
                      o--
                    ) {
                      var l = a.attributes[o].nodeName,
                        i = a.attributes[o].nodeValue;
                      -1 !== l.indexOf(":") &&
                        (r.push({ name: l, value: i }), a.removeAttribute(l));
                    }
                    for (o = 0, n = r.length; o < n; o++) {
                      var s = t.createAttribute(
                        r[o].name.replace(":", "_dt_b_namespace_token_")
                      );
                      (s.value = r[o].value), a.setAttributeNode(s);
                    }
                  }
                  var u = F.serializeToString(t);
                  C &&
                    (-1 === u.indexOf("<?xml") &&
                      (u =
                        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
                        u),
                    (u = u.replace(/_dt_b_namespace_token_/g, ":"))),
                    (u = u
                      .replace(/<row xmlns="" /g, "<row ")
                      .replace(/<cols xmlns="">/g, "<cols>")),
                    d.file(e, u);
                }
              });
          })(S, p),
            S.generateAsync
              ? S.generateAsync(x).then(function (e) {
                  I(e, T(a));
                })
              : I(S.generate(x), T(a));
        },
        filename: "*",
        extension: ".xlsx",
        exportOptions: {},
        header: !0,
        footer: !1,
      }),
      (t.ext.buttons.pdfHtml5 = {
        className: "buttons-pdf buttons-html5",
        available: function () {
          return e.FileReader !== _ && f;
        },
        text: function (e) {
          return e.i18n("buttons.pdf", "PDF");
        },
        action: function (e, t, n, a) {
          h(a);
          var r = t.buttons.exportData(a.exportOptions),
            o = [];
          a.header &&
            o.push(
              D.map(r.header, function (e) {
                return {
                  text: "string" == typeof e ? e : e + "",
                  style: "tableHeader",
                };
              })
            );
          for (var l = 0, i = r.body.length; l < i; l++)
            o.push(
              D.map(r.body[l], function (e) {
                return {
                  text: "string" == typeof e ? e : e + "",
                  style: l % 2 ? "tableBodyEven" : "tableBodyOdd",
                };
              })
            );
          a.footer &&
            r.footer &&
            o.push(
              D.map(r.footer, function (e) {
                return {
                  text: "string" == typeof e ? e : e + "",
                  style: "tableFooter",
                };
              })
            );
          var s,
            u = {
              pageSize: a.pageSize,
              pageOrientation: a.orientation,
              content: [
                { table: { headerRows: 1, body: o }, layout: "noBorders" },
              ],
              styles: {
                tableHeader: {
                  bold: !0,
                  fontSize: 11,
                  color: "white",
                  fillColor: "#2d4154",
                  alignment: "center",
                },
                tableBodyEven: {},
                tableBodyOdd: { fillColor: "#f3f3f3" },
                tableFooter: {
                  bold: !0,
                  fontSize: 11,
                  color: "white",
                  fillColor: "#2d4154",
                },
                title: { alignment: "center", fontSize: 15 },
                message: {},
              },
              defaultStyle: { fontSize: 10 },
            };
          a.message &&
            u.content.unshift({
              text: a.message,
              style: "message",
              margin: [0, 0, 0, 12],
            }),
            a.title &&
              u.content.unshift({
                text:
                  ("function" == typeof (s = a.title) && (s = s()),
                  -1 !== s.indexOf("*")
                    ? s.replace("*", D("title").text() || "Exported data")
                    : s),
                style: "title",
                margin: [0, 0, 0, 12],
              }),
            a.customize && a.customize(u, a);
          var c = f.createPdf(u);
          "open" !== a.download || g()
            ? c.getBuffer(function (e) {
                var t = new Blob([e], { type: "application/pdf" });
                I(t, T(a));
              })
            : c.open();
        },
        title: "*",
        filename: "*",
        extension: ".pdf",
        exportOptions: {},
        orientation: "portrait",
        pageSize: "A4",
        header: !0,
        footer: !1,
        message: null,
        customize: null,
        download: "download",
      }),
      t.Buttons
    );
  });
