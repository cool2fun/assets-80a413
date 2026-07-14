(function () {
  window.GameAPI = window.GameAPI || {
    loadAPI: function (callback) {
      var api = {
        GameBreak: {
          request: function (pause, resume) {
            if (typeof pause === "function") pause();
            if (typeof resume === "function") resume();
          }
        }
      };
      if (typeof callback === "function") callback(api);
      return api;
    }
  };
})();
