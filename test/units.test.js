import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { convert, listUnits, categories, unit } from '../src/index.js';

const approx = (a, b, eps = 0.01) => Math.abs(a - b) < eps;

describe('Length', () => {
  it('should convert km to m', () => assert.equal(convert(1, 'km', 'm'), 1000));
  it('should convert m to ft', () => assert.ok(approx(convert(1, 'm', 'ft'), 3.28)));
  it('should convert miles to km', () => assert.ok(approx(convert(1, 'mi', 'km'), 1.609)));
  it('should convert inches to cm', () => assert.ok(approx(convert(1, 'in', 'cm'), 2.54)));
});

describe('Weight', () => {
  it('should convert kg to lb', () => assert.ok(approx(convert(1, 'kg', 'lb'), 2.205)));
  it('should convert lb to kg', () => assert.ok(approx(convert(100, 'lb', 'kg'), 45.36)));
  it('should convert g to oz', () => assert.ok(approx(convert(100, 'g', 'oz'), 3.527)));
});

describe('Temperature', () => {
  it('should convert C to F', () => assert.equal(convert(100, 'C', 'F'), 212));
  it('should convert F to C', () => assert.equal(convert(32, 'F', 'C'), 0));
  it('should convert C to K', () => assert.equal(convert(0, 'C', 'K'), 273.15));
  it('should convert K to C', () => assert.equal(convert(373.15, 'K', 'C'), 100));
});

describe('Time', () => {
  it('should convert hours to seconds', () => assert.equal(convert(1, 'h', 's'), 3600));
  it('should convert days to hours', () => assert.equal(convert(1, 'day', 'h'), 24));
  it('should convert weeks to days', () => assert.equal(convert(1, 'week', 'day'), 7));
});

describe('Speed', () => {
  it('should convert km/h to mph', () => assert.ok(approx(convert(100, 'km/h', 'mph'), 62.14)));
  it('should convert m/s to km/h', () => assert.ok(approx(convert(1, 'm/s', 'km/h'), 3.6)));
});

describe('Data', () => {
  it('should convert GB to MB', () => assert.equal(convert(1, 'GB', 'MB'), 1024));
  it('should convert MB to KB', () => assert.equal(convert(1, 'MB', 'KB'), 1024));
  it('should convert TB to GB', () => assert.equal(convert(1, 'TB', 'GB'), 1024));
});

describe('Volume', () => {
  it('should convert gal to L', () => assert.ok(approx(convert(1, 'gal', 'L'), 3.785)));
  it('should convert L to mL', () => assert.equal(convert(1, 'L', 'mL'), 1000));
});

describe('Fluent API', () => {
  it('should convert with unit()', () => {
    assert.equal(unit(1, 'km').to('m'), 1000);
  });
});

describe('Metadata', () => {
  it('should list categories', () => assert.ok(categories().includes('length')));
  it('should list units', () => assert.ok(listUnits('length').includes('km')));
});

describe('Error handling', () => {
  it('should throw for incompatible units', () => {
    assert.throws(() => convert(1, 'km', 'kg'));
  });
});
