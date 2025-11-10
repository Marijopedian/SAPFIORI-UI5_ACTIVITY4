sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.training.activity3.controller.MainView", {
        onInit() {
            
            
            
        },

        onChangeMOP: function (oEvent) {
                var sSelectedKey = oEvent.getParameter("selectedItem").getProperty("key");
                var oMobileLabel = this.getView().byId("idLblPhone");
                var oMobileInput = this.getView().byId("idInputPhone");
                var oCreditLabel = this.getView().byId("idLblCC");
                var oCreditInput = this.getView().byId("idInputCC");

                if (sSelectedKey === "GCASH"){
                    // show the mobile field
                    oMobileLabel.setVisible(true);
                    oMobileInput.setVisible(true);
                    oCreditLabel.setVisible(false);
                    oCreditInput.setVisible(false);
                     sap.m.MessageToast.show("GCASH");
                }else if (sSelectedKey === "CC"){
                    // show the Credit card field
                    oCreditLabel.setVisible(true);
                    oCreditInput.setVisible(true);
                    oMobileLabel.setVisible(false);
                    oMobileInput.setVisible(false);
                     sap.m.MessageToast.show("Credit Card");
                } else {
                    oMobileLabel.setVisible(false);
                    oMobileInput.setVisible(false);
                    oCreditLabel.setVisible(false);
                    oCreditInput.setVisible(false);
                    sap.m.MessageToast.show("Cash on Delivery");
                }
            },

       onPressCheckout: function (){

            var oInputFName = this.getView().byId("idInptFName");

            var oInputLName = this.getView().byId("idInptLName");

            var oInputFNameValue = oInputFName.getValue();

            var oInputLNameValue = oInputLName.getValue();

            var oRouter = this.getOwnerComponent().getRouter();


            // Check if first name and last name is blank

            if (oInputFNameValue === "" || oInputLNameValue === ""){


            // set value state to Error

            oInputFName.setValueState("Error");

            oInputLName.setValueState("Error");

            } else {

            oInputFName.setValueState("None");

            oInputLName.setValueState("None");


            //Navigate to review page passing first

            oRouter.navTo("RouteReviewPage", {

            firstName: oInputFNameValue

            });


            }

            },
                
       toggleFooter: function () {
			this._Page.setFloatingFooter(!this._Page.getFloatingFooter());
		},

        onAddItem: function (){

            // Comment this code for now

            // var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();

            // var sMsg = oTextBundle.getText("addButtonMsg");

            // this.fnDisplayMsg(sMsg);


            // Instantiate the fragment


            // create dialog lazily

            if (!this.oDialog) {

            // By using loadFragment, we are adding the fragment as a dependent to the View

            // By doing so, we can use the functions inside the view's controller

            this.oDialog = this.loadFragment({

            name: "com.training.activity3.fragment.ProductDialog"

            });

            }

            this.oDialog.then(function(oDialog) {

            oDialog.open();

            });

            },

            onCloseDialog: function (){

            this.getView().byId("idProductDialog").close();

            },

        

        
    });

});


    
