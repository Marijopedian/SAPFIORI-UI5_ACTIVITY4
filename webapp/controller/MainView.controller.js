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
         var oInputFnameValue = this.getView().byId("idInptFName").getValue();
         if(oInputFnameValue == ""){
            sap.m.MessageToast.show("Required field is blank");
         }
        
       },
       
       toggleFooter: function () {
			this._Page.setFloatingFooter(!this._Page.getFloatingFooter());
		},

        

        
    });

});


    
