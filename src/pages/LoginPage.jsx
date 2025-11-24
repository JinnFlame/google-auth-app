import React from "react";
import { useSelector } from "react-redux";
import { LoginButton } from "../features/auth/AuthButtons";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const { isAuthenticated, user } = useSelector(s => s.auth);

  return (
    <div className="main-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="glass-card fade-in-up">
              {!isAuthenticated ? (
                <>
                  <div className="card-header text-center my-3">
                    <h1>¡Bienvenido de nuevo!</h1>
                    <p className="mb-0">Accede a tu cuenta para continuar</p>
                  </div>
                  
                  <div className="card-body">
                    <div className="text-center mb-4">
                      <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center" 
                           style={{width: '80px', height: '80px', background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
                        <i className="fas fa-lock text-white fs-3"></i>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="text-center fw-bold">Iniciar Sesión</h3>
                    </div>
                    
                    <div className="d-grid gap-3">
                      <LoginButton />
                    </div>
                    
                    <div className="mt-4 text-center">
                      <small className="text-muted">
                        Al continuar, aceptas nuestros{' '}
                        <a href="#" className="text-primary text-decoration-none">Términos de servicio</a>{' '}
                        y{' '}
                        <a href="#" className="text-primary text-decoration-none">Política de privacidad</a>
                      </small>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="card-header text-center my-3">
                    <h1>¡Hola de nuevo!</h1>
                    <p className="mb-0">Ya estás autenticado en el sistema</p>
                  </div>
                  
                  <div className="card-body text-center">
                    <img 
                      src={user?.photoURL} 
                      alt="Avatar" 
                      className="profile-img"
                    />
                    
                    <h3 className="fw-bold mb-2">{user?.displayName}</h3>
                    <p className="text-muted mb-4">{user?.email}</p>
                    
                    <div className="d-grid gap-2">
                      <Link to="/dashboard" className="btn btn-gradient">
                        <i className="fas fa-tachometer-alt me-2"></i>
                        Ir al Dashboard
                      </Link>
                    </div>
                    
                    <div className="mt-4">
                      <small className="text-muted">
                        Sesión activa • Último acceso: Hoy
                      </small>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}