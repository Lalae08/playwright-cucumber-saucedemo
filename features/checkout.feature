Feature: Comprar

  Scenario: Completar compra
    Given el usuario tiene un producto en el carrito
    When completa el proceso de compra
    Then debería ver la confirmación de compra