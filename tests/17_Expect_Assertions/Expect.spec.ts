import  {test,expect} from  '@playwright/test';

test.describe('expected Assertions', () => {

 test ('Verfication' , async ({page}) => {

    expect(1+2).toBe(3);
    expect(false).toBeFalsy();
    expect(true).toBeTruthy();
    expect(null).toBeNull();
    expect(34).toBeGreaterThan(11);
    expect ([1,2,3,4]).toEqual([1,2,3,4]);
    expect({role : 'admin'}).toEqual({role : 'admin'});
    expect({age : 20, role : 'admin'}).toEqual({age : 20, role : 'admin'});

 })

})