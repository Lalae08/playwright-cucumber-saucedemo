Feature: Login en SauceDemo

  Scenario: Login exitoso con usuario estándar
    Given el usuario abre la página de login
    When ingresa usuario "standard_user"
    And ingresa password "secret_sauce"
    And hace clic en login
    Then debería ver la página de productos

  Scenario: Login exitoso con contraseña inválido
    Given el usuario abre la página de login
    When ingresa usuario "standard_user1"
    And ingresa password "secret_sauce1"
    And hace clic en login
    Then debería ver un mensaje de error

  Scenario: Login con usuario bloqueado
    Given el usuario abre la página de login
    When ingresa usuario "locked_out_user"
    And ingresa password "secret_sauce"
    And hace clic en login
    Then debería ver un mensaje de error