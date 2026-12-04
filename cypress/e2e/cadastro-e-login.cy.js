describe("Fluxo 01 - Cadastro de Cliente e Login (Cenário Positivo)", () => {
  let dados;
  let usuarioDinamico;

  before(() => {
    cy.fixture("massa_dados_ficticios").then((fixtureData) => {
      dados = fixtureData;
      const sufixoUnico = `${String(Date.now()).slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
      usuarioDinamico = `qa_${sufixoUnico}`;
    });
  });

  it("Deve cadastrar um novo cliente com dados fictícios e realizar login com sucesso", () => {
    cy.visit("/index.htm");
    cy.contains("Register").click();

    cy.get('input[id="customer.firstName"]').type(dados.clienteFicticio.firstName);
    cy.get('input[id="customer.lastName"]').type(dados.clienteFicticio.lastName);
    cy.get('input[id="customer.address.street"]').type(dados.clienteFicticio.street);
    cy.get('input[id="customer.address.city"]').type(dados.clienteFicticio.city);
    cy.get('input[id="customer.address.state"]').type(dados.clienteFicticio.state);
    cy.get('input[id="customer.address.zipCode"]').type(dados.clienteFicticio.zipCode);
    cy.get('input[id="customer.phoneNumber"]').type(dados.clienteFicticio.phone);
    cy.get('input[id="customer.ssn"]').type(dados.clienteFicticio.ssn);

    cy.get('input[id="customer.username"]').type(usuarioDinamico);
    cy.get('input[id="customer.password"]').type(dados.clienteFicticio.password);
    cy.get('input[id="repeatedPassword"]').type(dados.clienteFicticio.password);
    cy.get('input[value="Register"]').click();

    cy.get("#rightPanel").should("contain", "Your account was created successfully");
    cy.screenshot("01-cadastro-concluido");

    cy.contains("Log Out").click();
    cy.get('input[name="username"]').type(usuarioDinamico);
    cy.get('input[name="password"]').type(dados.clienteFicticio.password);
    cy.get('input[value="Log In"]').click();

    cy.get("#leftPanel").should("contain", `Welcome ${dados.clienteFicticio.firstName}`);
    cy.get("#rightPanel").should("contain", "Accounts Overview");
    cy.screenshot("01-login-sucesso");
  });
});