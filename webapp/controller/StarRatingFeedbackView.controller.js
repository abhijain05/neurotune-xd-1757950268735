sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/m/MessagePopover",
  "sap/m/MessageItem",
  "sap/ui/core/library"
], function (Controller, JSONModel, MessageToast, MessageBox, MessagePopover, MessageItem, coreLibrary) {
  "use strict";

  // Shortcut for sap.ui.core.MessageType
  var MessageType = coreLibrary.MessageType;

  /**
   * @class StarRatingFeedbackView controller
   * This controller handles user interactions and data binding for the star rating feedback view.
   */
  return Controller.extend("converted.starratingfeedbackview.controller.StarRatingFeedbackView", {

    /**
     * Called when the view is initialized.
     * @public
     */
    onInit: function () {
      // Initialize the view model
      var oViewModel = new JSONModel({
        rating: null,
        comments: ""
      });
      this.getView().setModel(oViewModel, "view");

      // Initialize the message model
      var oMessageModel = new JSONModel({
        messages: [{
          type: MessageType.Information,
          title: "Welcome",
          description: "Please submit your feedback.",
          subtitle: "Provide rating and comments.",
          counter: 1
        }]
      });
      this.getView().setModel(oMessageModel, "messages");
      
      // Load mock data for rating options
      var oRatingOptionsModel = new JSONModel();
      oRatingOptionsModel.loadData("model/mockData/ratingOptions.json");
      this.getView().setModel(oRatingOptionsModel, "ratingOptions");

    },

    /**
     * Handles the submit button press event.
     * @public
     */
    onSubmitFeedback: function () {
      var oViewModel = this.getView().getModel("view");
      var iRating = oViewModel.getProperty("/rating");
      var sComments = oViewModel.getProperty("/comments");

      // Validate input
      if (!iRating) {
        MessageBox.error("Please select a rating.");
        return;
      }

      // Display confirmation message
      MessageBox.confirm("Submit feedback with " + iRating + " stars?", {
        title: "Confirm Submission",
        onClose: function (oAction) {
          if (oAction === MessageBox.Action.OK) {
            // Submit the feedback (in a real app, this would send the data to a backend)
            MessageToast.show("Feedback submitted successfully!");

            // Reset the form
            oViewModel.setProperty("/rating", null);
            oViewModel.setProperty("/comments", "");
          } else {
            MessageToast.show("Submission cancelled.");
          }
        }.bind(this)
      });
    },

    /**
     * Handles the rating selection change event.
     * @param {sap.ui.base.Event} oEvent The event object
     * @public
     */
    onRatingChange: function (oEvent) {
      var iSelectedRating = oEvent.getParameter("selectedKey");
      var oViewModel = this.getView().getModel("view");
      oViewModel.setProperty("/rating", parseInt(iSelectedRating, 10)); // Store the rating as a number
    },

    /**
     * Opens the message popover.
     * @param {sap.ui.base.Event} oEvent The event object
     * @public
     */
    handleMessagePopoverPress: function (oEvent) {
      if (!this._messagePopover) {
        this._messagePopover = new MessagePopover({
          items: {
            path: "messages>/messages",
            template: new MessageItem({
              type: "{messages>type}",
              title: "{messages>title}",
              description: "{messages>description}",
              subtitle: "{messages>subtitle}",
              counter: "{messages>counter}"
            })
          }
        });
        this.getView().addDependent(this._messagePopover);
      }
      this._messagePopover.toggle(oEvent.getSource());
    }
  });
});
