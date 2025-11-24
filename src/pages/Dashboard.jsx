import React from "react";
import { useSelector } from "react-redux";
import { LogoutButton } from "../features/auth/AuthButtons";

export default function Dashboard() {
  const { user } = useSelector(s => s.auth);

  return (
    <div className="main-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="glass-card fade-in-up">
              {/* Header del Dashboard */}
              <div className="card-header text-start">
                <div className="row align-items-center">
                  <div className="col-md-6 my-3">
                    <h1 className="mb-2">Dashboard</h1>
                    <p className="mb-0">Bienvenido a tu panel de control</p>
                  </div>
                </div>
              </div>
              
              <div className="card-body">
                {/* Información del usuario */}
                <div className="row align-items-center mb-5">
                  <div className="col-md-2 text-center">
                    <img 
                      src={user?.photoURL} 
                      alt="Avatar" 
                      className="profile-img"
                    />
                  </div>
                  <div className="col-md-6">
                    <h2 className="fw-bold mb-1">{user?.displayName}</h2>
                    <p className="text-muted mb-2">
                      <i className="fas fa-envelope me-2"></i>
                      {user?.email}
                    </p>
                    <p className="text-muted mb-0">
                      <i className="fas fa-id-card me-2"></i>
                      ID: {user?.uid}
                    </p>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="d-grid gap-2">
                      <LogoutButton />
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="row mb-5">
                  <div className="col-md-3 mb-3">
                    <div className="stats-card">
                      <div className="stats-number">12</div>
                      <div className="stats-label">Proyectos Activos</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-3">
                    <div className="stats-card">
                      <div className="stats-number">47</div>
                      <div className="stats-label">Tareas Completadas</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-3">
                    <div className="stats-card">
                      <div className="stats-number">89%</div>
                      <div className="stats-label">Rendimiento</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-3">
                    <div className="stats-card">
                      <div className="stats-number">5</div>
                      <div className="stats-label">Miembros</div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  {/* Actividad Reciente */}
                  <div className="col-md-8 mb-4">
                    <div className="glass-card h-100">
                      <div className="card-body">
                        <h5 className="fw-bold mb-4">
                          <i className="fas fa-history me-2 text-primary"></i>
                          Actividad Reciente
                        </h5>
                        
                        <ul className="activity-list">
                          <li className="activity-item">
                            <div className="activity-icon">
                              <i className="fas fa-check"></i>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1 fw-bold">Tarea completada</h6>
                              <p className="mb-0 text-muted">Diseño de interfaz de usuario</p>
                            </div>
                            <small className="text-muted">Hace 2 horas</small>
                          </li>
                          
                          <li className="activity-item">
                            <div className="activity-icon">
                              <i className="fas fa-upload"></i>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1 fw-bold">Archivo subido</h6>
                              <p className="mb-0 text-muted">documento-final.pdf</p>
                            </div>
                            <small className="text-muted">Hace 4 horas</small>
                          </li>
                          
                          <li className="activity-item">
                            <div className="activity-icon">
                              <i className="fas fa-user-plus"></i>
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-1 fw-bold">Nuevo miembro</h6>
                              <p className="mb-0 text-muted">María González se unió al equipo</p>
                            </div>
                            <small className="text-muted">Ayer</small>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Progreso */}
                  <div className="col-md-4 mb-4">
                    <div className="glass-card h-100">
                      <div className="card-body">
                        <h5 className="fw-bold mb-4">
                          <i className="fas fa-chart-line me-2 text-success"></i>
                          Progreso Mensual
                        </h5>
                        
                        <div className="mb-4">
                          <div className="d-flex justify-content-between mb-2">
                            <span>Objetivos</span>
                            <span>75%</span>
                          </div>
                          <div className="progress">
                            <div className="progress-bar" style={{width: '75%'}}></div>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="d-flex justify-content-between mb-2">
                            <span>Proyectos</span>
                            <span>90%</span>
                          </div>
                          <div className="progress">
                            <div className="progress-bar" style={{width: '90%'}}></div>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="d-flex justify-content-between mb-2">
                            <span>Metas</span>
                            <span>60%</span>
                          </div>
                          <div className="progress">
                            <div className="progress-bar" style={{width: '60%'}}></div>
                          </div>
                        </div>
                        
                        <div className="text-center mt-4">
                          <button className="btn btn-gradient">
                            <i className="fas fa-plus me-2"></i>
                            Nuevo Proyecto
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}