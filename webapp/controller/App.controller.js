sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  /**
   * @class App controller
   * This controller is responsible for the app's overall behavior,
   * including routing and navigation.
   */
  return Controller.extend("converted.starratingfeedbackview.controller.App", {

    /**
     * Called when the app controller is initialized.
     * @public
     */
    onInit: function () {
      // Log the initialization
      console.log("App controller initialized");

      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      // Check if the router is available
      if (oRouter) {
        console.log("Router found, initializing navigation");

        // Attach bypassed handler for route errors
        oRouter.attachBypassed(function (oEvent) {
          console.log("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to the main view if no hash is present in the URL
        if (!window.location.hash || window.location.hash === "#") {
          console.log("No hash found, navigating to main route");
          // Delay the navigation to ensure the app is fully initialized
          setTimeout(function () {
            oRouter.navTo("main");
          }, 100);
        }
      } else {
        // Log an error if the router is not found
        console.error("Router not found in App controller");
      }
    }
  });
});
