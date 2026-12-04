describe("Fluxo 03 - Validação de Bloqueios e Mensagens de Erro (Cenário Negativo)", () => {
  let dados;

  before(() => {
    cy.fixture("massa_dados_ficticios").then((fixtureData) => {
      dados = fixtureData;
    });
  });

  it("Deve exibir mensagem de erro ao tentar autenticar com credenciais inexistentes", () => {
    cy.visit("/index.htm");
    cy.get('input[name="username"]').type(dados.credenciaisInvalidas.username);
    cy.get('input[name="password"]').type(dados.credenciaisInvalidas.password);
    cy.get('input[value="Log In"]').click();

    cy.get("#rightPanel .error").should("be.visible");
    cy.get("#leftPanel").should("not.contain", "Accounts Overview");
    cy.screenshot("03-erro-login-invalido");
  });

  it("Deve bloquear transferência financeira quando o campo de valor estiver em branco", () => {
    const sufixoUnico = `${String(Date.now()).slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
    const usuarioTemp = `qa_${sufixoUnico}`;

    cy.visit("/register.htm");
    cy.get('input[id="customer.firstName"]').type(dados.clienteFicticio.firstName);
    cy.get('input[id="customer.lastName"]').type(dados.clienteFicticio.lastName);
    cy.get('input[id="customer.address.street"]').type(dados.clienteFicticio.street);
    cy.get('input[id="customer.address.city"]').type(dados.clienteFicticio.city);
    cy.get('input[id="customer.address.state"]').type(dados.clienteFicticio.state);
    cy.get('input[id="customer.address.zipCode"]').type(dados.clienteFicticio.zipCode);
    cy.get('input[id="customer.phoneNumber"]').type(dados.clienteFicticio.phone);
    cy.get('input[id="customer.ssn"]').type(dados.clienteFicticio.ssn);
    cy.get('input[id="customer.username"]').type(usuarioTemp);
    cy.get('input[id="customer.password"]').type(dados.clienteFicticio.password);
    cy.get('input[id="repeatedPassword"]').type(dados.clienteFicticio.password);
    cy.get('input[value="Register"]').click();

    cy.contains("Transfer Funds").click();
    cy.get("select#fromAccountId option").should("have.length.greaterThan", 0);
    cy.wait(1000);
    cy.get("input#amount").clear();
    cy.get('input[value="Transfer"]').click();

    cy.get("#showResult").should("not.be.visible");
    cy.get("#showError").should("be.visible");
    cy.screenshot("03-erro-transferencia-vazia");
  });
});