sap.ui.define([
   "sap/ui/core/UIComponent",
   "sap/ui/model/json/JSONModel",
   "sap/ui/model/resource/ResourceModel"
], (UIComponent, JSONModel, ResourceModel) => {
   "use strict";

   return UIComponent.extend("ui5.walkthrough.Component", {
        //Se configura y se llama a la vista
        metadata:{
            "interfaces": ["sap.ui.core.IAsyncContentCreation"],
            manifest: "json"
            //Se inicializa la vista
            // "rootView": {
            //     "viewName": "ui5.walkthrough.view.App",
            //     "type": "XML",
            //     "id": "app"
            // }
        },

        //Se carga esos datos en los componentes
        init() {
            // call the init function of the parent
            UIComponent.prototype.init.apply(this, arguments);
            
            //Configurar el modelo de datos
            var oData ={
            // set data model on view
                recipient:{
                name: "mundo"
                }
            }

            //Se llama al modelo
            var oModel = new JSONModel(oData);

            //Dispara ese modelo
            this.setModel(oModel);

            //Configurar el modelo para traducir texto
            var i18nModel= new ResourceModel({
                bundleName: "ui5.walkthrough.i18n.i18n"
            })

            this.setModel(i18nModel,"i18n");

        }
   });
});