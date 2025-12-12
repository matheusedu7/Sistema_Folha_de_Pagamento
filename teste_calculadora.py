import unittest
import os
import time
from selenium import webdriver
from selenium.webdriver.common.by import By

class TestCalculadora(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        cls.driver = webdriver.Chrome()

        caminho = os.path.abspath("index.html") # Caminho absoluto pra funcionar em qualquer PC
        cls.url = f"file:///{caminho}"

    # Garantir que a página ta carregada e visível antes de fazer cada operação
    def setUp(self):
        self.driver.get(self.url)
        self.driver.maximize_window()
        time.sleep(1)


    # Tirar o print já com o nome do teste e salvar
    def tearDown(self):
        nome = self._testMethodName
        self.driver.save_screenshot(f"{nome}.png")

    # Encerrar o processo no fim
    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

    # Função principal pra automatizar e n repetir o código
    def calcular(self, valor):
        self.driver.find_element(By.ID, "salarioBruto").clear()
        self.driver.find_element(By.ID, "salarioBruto").send_keys(valor)
        self.driver.find_element(By.ID, "btnCalcular").click()
        time.sleep(1.5)

    # CT-01: R$ 2.000,00 
    def test_ct01_salario_2000(self):
        self.calcular("2000,00")
        resultado = self.driver.find_element(By.ID, "resLiquido").text
        self.assertIn("1.842,77", resultado)

    # CT-02: R$ 4.500,00 
    def test_ct02_salario_4500(self):
        self.calcular("4500,00")
        resultado = self.driver.find_element(By.ID, "resLiquido").text
        self.assertIn("3.822,30", resultado)

    # CT-03: R$ 7.500,00 
    def test_ct03_salario_7500(self):
        self.calcular("7500,00")
        resultado = self.driver.find_element(By.ID, "resLiquido").text
        self.assertIn("5.723,02", resultado)

    # CT-04: Inválido 
    def test_ct04_invalido(self):
        self.calcular("tesdtestestestesteste")
        erro = self.driver.find_element(By.ID, "msgErro").text
        self.assertIn("Insira um valor válido", erro)

if __name__ == "__main__":
    unittest.main()