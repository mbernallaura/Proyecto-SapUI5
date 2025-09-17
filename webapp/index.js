sap.ui.define([
    "sap/m/Text",
    "sap/ui/core/ComponentContainer"
    // "sap/ui/core/mvc/XMLView"
], (Text, ComponentContainer) => {
	"use strict";

    //Llamar vista
    // XMLView.create({
    //     viewName:"ui5.walkthrough.view.App"
    // }).then(function(oView){
    //     oView.placeAt("content");
    // });

    new Text({
        text:"Controlador"
    }).placeAt("content");
	alert("UI5 is ready");

    //Llamar componente donde se encapsula todo
    new ComponentContainer({
		name: "ui5.walkthrough",
		settings : {
			id : "walkthrough"
		},
		async: true
	}).placeAt("content");

});