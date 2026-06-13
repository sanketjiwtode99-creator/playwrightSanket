Feature: ecommerce Validation

    Scenario: Placing the order
    Given a registration to ecommerce application with "anshika" as firstName and "test" as lastName and "Test@1234" as password
    When Add "zara coat 3" is displayed in the cart
    Then Verify "Zara coat 3" is displayed in the cart