// ============================================================================
// mekanismgenerators — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/heat_generator',
        output: 'mekanismgenerators:heat_generator',
        pattern: ['AAB', 'ACD', 'BDE'],
        key: {
          A: 'techreborn:cupronickel_heating_coil',
          B: '#c:ingots/osmiridium',
          C: 'mekanism:steel_casing',
          D: 'mekanism:basic_control_circuit',
          E: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/solar_generator',
        output: 'mekanismgenerators:solar_generator',
        pattern: ['AAA', 'BCB', ' B '],
        key: {
          A: 'mekanismgenerators:solar_panel',
          B: '#c:ingots/osmiridium',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/advanced_solar_generator',
        output: 'mekanismgenerators:advanced_solar_generator',
        pattern: ['ABA', 'ABA', ' C '],
        key: {
          A: 'mekanismgenerators:solar_generator',
          B: '#c:rods/iron',
          C: '#c:ingots/iron'
        }
      },
      {
        id: 'shaped/bio_generator',
        output: 'mekanismgenerators:bio_generator',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: '#c:fuels/bio',
          D: 'mekanism:steel_casing',
          E: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/gas_burning_generator',
        output: 'mekanismgenerators:gas_burning_generator',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/advanced',
          C: 'mekanism:basic_chemical_tank',
          D: 'mekanism:steel_casing',
          E: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/turbine_blade',
        output: 'mekanismgenerators:turbine_blade',
        pattern: [' A ', 'ABA', ' A '],
        key: { A: '#c:ingots/steel', B: '#c:gears/steel' }
      },
      {
        id: 'shaped/solar_panel',
        output: 'mekanismgenerators:solar_panel',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: 'techreborn:reinforced_glass',
          B: 'enderio:photovoltaic_plate',
          C: '#c:alloys/ultimate',
          D: '#c:ingots/osmiridium'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mekanism_mek_data/wind_generator',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { item: 'mekanismgenerators:turbine_blade' },
            C: { tag: 'c:circuits/basic' },
            E: { item: 'techreborn:solid_fuel_generator' },
            O: { tag: 'c:ingots/osmiridium' },
            M: { tag: 'c:plates/magnalium' }
          },
          pattern: ['MAM', 'MCM', 'OEO'],
          result: { count: 1, id: 'mekanismgenerators:wind_generator' }
        }
      }
    ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
  })
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
