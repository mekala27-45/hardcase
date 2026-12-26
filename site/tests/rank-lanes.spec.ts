import {expect,test} from '@playwright/test';

test('linked rank example distinguishes moves from unpaired results',async({page})=>{
  await page.goto('/hardcase/#compare');
  const panel=page.getByRole('region',{name:'Linked rankings'});
  await expect(panel).toContainText('Illustrative example');
  await panel.getByRole('button',{name:/DNA transport/}).first().click();
  await expect(panel.locator('[aria-pressed=true]')).toHaveCount(2);
  await expect(panel.locator('output')).toContainText('Up 1');
  await panel.getByRole('button',{name:/Protein folding/}).press('Enter');
  await expect(panel.locator('output')).toContainText('Left the list');
  await page.setViewportSize({width:390,height:844});
  await panel.getByRole('button',{name:/Oxidative stress/}).click();
  await expect(panel.locator('output')).toContainText('Entered the list');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBeTruthy();
});
