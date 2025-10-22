import React, { Component } from "react";
import loadingimage from "../assets/images/loadingscreen.jpg";
import Global from "../Global";
import axios from "axios";
import { NavLink } from "react-router-dom";

export default class HomeDepartamentos extends Component {
  url = Global.urlDepartamentos;
  loaddepartamentos = () => {
    var request = "api/Departamentos";
    axios.get(this.url + request).then((response) => {
      this.setState({
        departamentos: response.data,
        status: true,
      });
    });
  };
  deleteDepartamento = (id) => {
    var request = "api/Departamentos/" + id;
    axios.delete(this.url + request, id).then((response) => {
      window.location.reload();
    });
  };
  state = {
    departamentos: [],
    status: false,
  };
  componentDidMount = () => {
    this.loaddepartamentos();
  };
  render() {
    return (
      <div className="p-5">
        <h1>Home Departamentos</h1>
        <br />
        {this.state.status == false ? (
          <img
            src={loadingimage}
            alt="loading..."
            className="w-100 h-100 position-absolute top-0 start-0"
          />
        ) : (
          <table className="table table-striped table-hover table-dark">
            <thead className="text-center bg-success">
              <th>Id</th>
              <th>Nombre</th>
              <th>Localidad</th>
              <th>Acciones</th>
            </thead>
            <tbody className="text-center">
              {this.state.departamentos.map((departamento, index) => {
                return (
                  <tr key={index}>
                    <td>{departamento.numero}</td>
                    <td>{departamento.nombre}</td>
                    <td>{departamento.localidad}</td>
                    <td>
                      <NavLink
                        to={
                          "/updatedepartamento/" +
                          departamento.numero +
                          "/" +
                          departamento.nombre +
                          "/" +
                          departamento.localidad
                        }
                        className="btn btn-warning text-light"
                      >
                        Modificar
                      </NavLink>
                      <button
                        className="btn btn-danger text-white"
                        onClick={() => {
                          this.deleteDepartamento(departamento.numero);
                        }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    );
  }
}
