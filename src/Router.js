import React, { Component } from "react";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import HomeDepartamentos from "./components/HomeDepartamentos";
import MenuDepartamentos from "./components/MenuDepartamentos";
import CreateDepartamento from "./components/CreateDepartamento";
import UpdateDepartamentos from "./components/UpdateDepartamentos";
import "./assets/css/router.css";

export default class Router extends Component {
  render() {
    function UpdateDepartamentosElement() {
      let { id, nombre, localidad } = useParams();
      return (
        <UpdateDepartamentos id={id} nombre={nombre} localidad={localidad} />
      );
    }
    return (
      <BrowserRouter>
        <MenuDepartamentos />
        <Routes>
          <Route path="/" element={<HomeDepartamentos />} />
          <Route path="/createdepartamento" element={<CreateDepartamento />} />
          <Route
            path="/updatedepartamento/:id/:nombre/:localidad"
            element={<UpdateDepartamentosElement />}
          />
        </Routes>
      </BrowserRouter>
    );
  }
}
