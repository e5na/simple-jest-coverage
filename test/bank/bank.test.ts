import { Bank } from '../../src/bank/bank'

describe('Bank', () => {
  let bank: Bank

  beforeEach(() => {
    bank = new Bank()
  })

  describe('deposit', () => {
    test('increases balance by the specified amount', () => {
      bank.deposit(100)
      expect(bank.getBalance()).toBe(100)

      bank.deposit(50)
      expect(bank.getBalance()).toBe(150)
    })
  })
  // TODO: withdraw tests to increase coverage according to the threshold
  describe('withdraw', () => {
    test('decreases balance by the specified amount', () => {
      bank.deposit(100)
      bank.withdraw(50)
      expect(bank.getBalance()).toBe(50)

      bank.withdraw(10)
      expect(bank.getBalance()).toBe(40)
    })
  })

  describe('enough balance', () => {
    test('has enough balance when deposited 100', () => {
      bank.deposit(100)
      expect(bank.hasEnoughBalance()).toBe(true)

      bank.withdraw(30)
      expect(bank.hasEnoughBalance()).toBe(true)
    })
  })
})
