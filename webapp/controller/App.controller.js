sap.ui.define([
   "sap/ui/core/mvc/Controller",
   "sap/m/MessageToast",
   "sap/ui/model/json/JSONModel",
   "sap/ui/model/resource/ResourceModel"
], (Controller, MessageToast, JSONModel, ResourceModel) => {
   "use strict";

   return Controller.extend("ui5.walkthrough.controller.App", {
      //Esta funcion se llamara cuando la pag se carge 
      onInit: function(){
         console.log("pagina esta cargando");
         
         // var oData ={
         //    // set data model on view
         //    recipient:{
         //       name: "mundo"
         //    }
         // }

         // //Se llama al modelo
         // var oModel = new JSONModel(oData);

         // //Los datos se asignan al  modelo y se estabece en esta vista
         // this.getView().setModel(oModel);

         //Configurar el modelo para traducir texto
         // var i18nModel= new ResourceModel({
         //    bundleName: "ui5.walkthrough.i18n.i18n"
         // })

         // this.getView().setModel(i18nModel,"i18n");
         
      },  

    //1.Primer manera Llamar a la funcion de la view
    //   onShowHello() {
    //      alert("Hola mundo")
    // };
    //2. Segunda manera Llamar a la funcion de la view
        onShowHello: function(){
            MessageToast.show("Hola mundo");
        }
   });
});