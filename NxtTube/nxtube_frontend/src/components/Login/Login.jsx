import React from 'react';
import { observer } from 'mobx-react-lite';
import './Login.css';
import { useStore } from '../../stores/StoreContext';

const Login = observer(() => {
    const { authStore, formStore } = useStore();

    const handleChange = (e) => {
        formStore.setLoginField(e.target.name, e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const result = await authStore.login(
            formStore.loginForm.username,
            formStore.loginForm.password
        );

        if (result.success) {
            formStore.resetLoginForm();
        }
    };

    const togglePasswordVisibility = () => {
        formStore.toggleShowPassword();
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                    className="login-top-image"
                    width="140" // or any size you want
                    height="auto"
                />
                </div>

                <form onSubmit={handleSubmit} className="login-form" autoComplete="off">
                    <div className="form-group">
                        <label htmlFor="username">USERNAME</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formStore.loginForm.username}
                            onChange={handleChange}
                            required
                            placeholder="Username"
                            autoComplete="off"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">PASSWORD</label>
                        <input
                            type={formStore.showPassword ? 'text' : 'password'}
                            id="password"
                            name="password"
                            value={formStore.loginForm.password}
                            onChange={handleChange}
                            required
                            placeholder="Password"
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="form-group">
                        <label>
                            <input
                                type="checkbox"
                                checked={formStore.showPassword}
                                onChange={togglePasswordVisibility}
                            />
                            Show Password
                        </label>
                    </div>

                    {authStore.error && <div className="error-message">{authStore.error}</div>}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={authStore.loading}
                    >
                        {authStore.loading ? 'Logging in...' : ' Login'}
                    </button>
                </form>
            </div>
        </div>
    );
});

export default Login; 