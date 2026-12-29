export const template = {
  verifyEmail: (username: string, link: string) => /*html*/`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verificar correo</title>
      <style>
        html {
          font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
        }
      </style>
    </head>
    <body>
      <header style="max-width: 700px; margin: auto; text-align: center;">
        <img style="width: 300px;" src="https://github.com/luisinhoLayme/imgs/blob/main/png/new-message.png?raw=true" alt="image new-message">
        <h1 style="text-align: center; text-transform: uppercase;">Autenticación - App</h1>
        <section  style="background-color: #6c63ff; padding: .5rem; text-align:center;border-radius: 1rem 1rem 0 0;">
            <img style="width: 60px;" src="https://github.com/luisinhoLayme/imgs/blob/main/png/gmail.png?raw=true" alt="image gmail">
        </section>
      </header>
      <section style="max-width: 700px; margin: auto;">
        <h2>Verificar corréo electrónico</h2>
        <p>Hola <span style="color: #6c63ff;font-weight: 700;">${username}</span></p>
        <p>
          Ya casi está listo para empezar a disfrutar de la App. Simplemente haz clic en el siguiente enlace para verificar tu dirección de correo electrónico. El enlace caduca en 1 hora.
        </p>
        <div style="text-align: center;">
          <a href="${link}" style="
            display: inline-block;
            background-color: #6c63ff;
            color: #fff;
            text-decoration: none;
            padding: .5rem 1rem;
            border-radius: .3rem;
            margin: 1.5rem 0;
            ">Verificar correo electrónico</a>
        </div>
        <span style="background-color: #6c63ff; width: 100%; height: 1px; display: inline-block; margin-bottom: 1rem;"></span>
        <div style="text-align: center;">
          | <a style="text-decoration: none;" href="http://localhost:5000/politica">Política y Privacidad</a> |
          <a style="text-decoration: none;" href="http://localhost:5000/condicion">Condiciones y Uso</a> |
        </div>
      </section>
    </body>
    </html>
  `,

  codigoOTP: (username: string, otp: string) => /*html*/`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Restablecer Contraseña</title>
      <style>
        html {
          font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
        }
      </style>
    </head>
    <body>
      <header style="max-width: 700px; margin: auto; text-align: center; background-color: #292929; border-radius: 1rem 1rem 0 0;">
        <img style="width: 300px;" src="https://github.com/luisinhoLayme/imgs/blob/main/png/mello.png?raw=true" alt="image new-message">
        <h1 style="text-align: center; color: #6c63ff; text-transform: uppercase;">Autenticación - App</h1>
        <section  style="background-color: #6c63ff; padding: .1rem; text-align: center; border-radius: 1rem 1rem 0 0;">
        </section>
      </header>
      <section style="max-width: 700px; margin: auto;">
        <h2>Restablecer Contraseña</h2>
        <p>Hola <span style="color: #6c63ff;font-weight: 700;">${ username }</span></p>

        <p style="margin: 0 0 .2rem 0;">Tu código OTP:</p>
        <div style="text-align: center; background-color: #e1e8f1; max-width: 500px; margin: auto;padding: 1.3rem;border-radius: 1rem;">
          <strong style="font-size: 2.8rem;color: #6c63ff;letter-spacing: 1rem;">${ otp }</strong>
        </div>
        <p style="text-align: center; margin: .2rem 0;font-size: 13px;">Tenga en cuenta que este código sólo es válido durante 10 minutos</p>

        <span style="background-color: #6c63ff; width: 100%; height: 1px; display: inline-block; margin: 1rem 0;"></span>
        <div style="text-align: center;">
          | <a style="text-decoration: none;" href="http://localhost:5000/politica">Política y Privacidad</a> |
          <a style="text-decoration: none;" href="http://localhost:5000/condicion">Condiciónes y Uso</a> |
        </div>
      </section>
    </body>
    </html>

  `
}
