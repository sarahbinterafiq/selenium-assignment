
const { Builder, By } = require('selenium-webdriver');
const assert = require('node:assert/strict');
const { test } = require('node:test');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test('Remove checkbox successfully', async () => {
    const driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get(URL);

        const removeButton = await driver.findElement(
            By.css('#checkbox-example button')
        );

        await removeButton.click();

        await driver.wait(async () => {
            const messages = await driver.findElements(By.id('message'));
            return messages.length > 0 &&
                (await messages[0].getText()) === "It's gone!";
        }, 10000);

        await driver.wait(async () => {
            const checkboxes = await driver.findElements(By.id('checkbox'));
            return checkboxes.length === 0;
        }, 10000);

        assert.equal(
            (await driver.findElement(By.id('message')).getText()),
            "It's gone!"
        );

        assert.equal(
            (await driver.findElements(By.id('checkbox'))).length,
            0
        );

    } finally {
        await driver.quit();
    }
});

test('Enable text field and enter name', async () => {
    const driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get(URL);

        let input = await driver.findElement(
            By.css('#input-example input')
        );

        assert.equal(await input.isEnabled(), false);

        const enableButton = await driver.findElement(
            By.css('#input-example button')
        );

        await enableButton.click();

        await driver.wait(async () => {
            input = await driver.findElement(
                By.css('#input-example input')
            );
            return await input.isEnabled();
        }, 10000);

        await input.sendKeys('Sarah Binte Rafiq');

        assert.equal(
            await input.getAttribute('value'),
            'Sarah Binte Rafiq'
        );

        await driver.wait(async () => {
            const messages = await driver.findElements(By.id('message'));
            return messages.length > 0 &&
                (await messages[0].getText()) === "It's enabled!";
        }, 10000);

        assert.equal(
            (await driver.findElement(By.id('message')).getText()),
            "It's enabled!"
        );

    } finally {
        await driver.quit();
    }
});
