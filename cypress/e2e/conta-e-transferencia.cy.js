describe("Fluxo 02 - Abertura de Conta e Transferência (Validação de Dados)", () => {
  let dados;
  let usuarioDinamico;

  before(() => {
    cy.fixture("massa_dados_ficticios").then((fixtureData) => {
      dados = fixtureData;
      const sufixoUnico = `${String(Date.now()).slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
      usuarioDinamico = `qa_${sufixoUnico}`;
    });
  });

  it("Deve abrir uma nova conta poupança, transferir valores e validar os dados do comprovante", () => {
    cy.visit("/register.htm");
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

    cy.contains("Open New Account").click();
    cy.get("select#type").select(dados.operacoes.tipoContaSavings);
    cy.get("select#fromAccountId option").should("have.length.greaterThan", 0);
    cy.wait(1000);
    cy.get('input[value="Open New Account"]').click();

    cy.get("#openAccountResult").should("contain", "Account Opened!");
    cy.get("#newAccountId")
      .contains(/^\d+$/)
      .then(($el) => {
        const contaDestino = $el.text().trim();
        cy.screenshot("02-nova-conta-aberta");

        cy.contains("Transfer Funds").click();
        cy.get("select#fromAccountId option").should("have.length.greaterThan", 0);
        cy.get("select#toAccountId option").should("have.length.greaterThan", 0);
        cy.wait(1000);
        cy.get("input#amount").type(dados.operacoes.valorTransferenciaValido);
        cy.get("select#toAccountId").select(contaDestino);
        cy.get('input[value="Transfer"]').click();

        cy.get("#showResult").should("be.visible");
        cy.get("#showResult").should("contain", "Transfer Complete!");
        cy.get("#amountResult").should("contain", `$${dados.operacoes.valorTransferenciaValido}.00`);
        cy.get("#toAccountIdResult").should("contain", contaDestino);
        cy.screenshot("02-comprovante-transferencia");
      });
  });
});