Feature: Carrito de compras

  Scenario: Agregar producto al carrito
    Given el usuario inicia sesión con "standard_user" y "secret_sauce"
    When agrega el producto "Sauce Labs Backpack" al carrito
    Then el carrito debería mostrar un producto

  Scenario: Quitar producto del carrito
    Given el usuario inicia sesión con "standard_user" y "secret_sauce"
    When agrega el producto "Sauce Labs Backpack" al carrito
    And elimina el producto "Sauce Labs Backpack" del carrito
    Then el carrito debería quedar vacío

