sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/Device"
], function (UIComponent, Device) {
  "use strict";

  /**
   * @class Component
   * The main component of the application.
   */
  return UIComponent.extend("converted.starratingfeedbackview.Component", {
    metadata: {
      manifest: "json"
    },

    /**
     * Initializes the component.
     * @public
     */
    init: function () {
      // Call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // Set device model
      this.setModel(new sap.ui.model.json.JSONModel(Device), "device");

      // Initialize the router for navigation
      this.getRouter().initialize();
    }
  });
});
