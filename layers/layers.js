var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_WorldImagery_1 = new ol.layer.Tile({
            'title': 'World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleTerrainHybrid_2 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Hybrid_3 = new ol.layer.Tile({
            'title': 'Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Satelit_4 = new ol.layer.Tile({
            'title': 'Satelit',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JalanLokal_5 = new ol.format.GeoJSON();
var features_JalanLokal_5 = format_JalanLokal_5.readFeatures(json_JalanLokal_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanLokal_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanLokal_5.addFeatures(features_JalanLokal_5);
var lyr_JalanLokal_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanLokal_5, 
                style: style_JalanLokal_5,
                popuplayertitle: 'Jalan Lokal',
                interactive: false,
                title: '<img src="styles/legend/JalanLokal_5.png" /> Jalan Lokal'
            });
var format_JalanUtama_6 = new ol.format.GeoJSON();
var features_JalanUtama_6 = format_JalanUtama_6.readFeatures(json_JalanUtama_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanUtama_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanUtama_6.addFeatures(features_JalanUtama_6);
var lyr_JalanUtama_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanUtama_6, 
                style: style_JalanUtama_6,
                popuplayertitle: 'Jalan Utama',
                interactive: false,
                title: '<img src="styles/legend/JalanUtama_6.png" /> Jalan Utama'
            });
var format_BG_7 = new ol.format.GeoJSON();
var features_BG_7 = format_BG_7.readFeatures(json_BG_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BG_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BG_7.addFeatures(features_BG_7);
var lyr_BG_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BG_7, 
                style: style_BG_7,
                popuplayertitle: 'BG',
                interactive: false,
                title: '<img src="styles/legend/BG_7.png" /> BG'
            });
var format_BatasDesa_8 = new ol.format.GeoJSON();
var features_BatasDesa_8 = format_BatasDesa_8.readFeatures(json_BatasDesa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_8.addFeatures(features_BatasDesa_8);
var lyr_BatasDesa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_8, 
                style: style_BatasDesa_8,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_8.png" /> Batas Desa'
            });
var format_BatasKecamatan_9 = new ol.format.GeoJSON();
var features_BatasKecamatan_9 = format_BatasKecamatan_9.readFeatures(json_BatasKecamatan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_9.addFeatures(features_BatasKecamatan_9);
var lyr_BatasKecamatan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_9, 
                style: style_BatasKecamatan_9,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_9.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_10 = new ol.format.GeoJSON();
var features_BatasKabupaten_10 = format_BatasKabupaten_10.readFeatures(json_BatasKabupaten_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_10.addFeatures(features_BatasKabupaten_10);
var lyr_BatasKabupaten_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_10, 
                style: style_BatasKabupaten_10,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_10.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_11 = new ol.format.GeoJSON();
var features_BatasProvinsi_11 = format_BatasProvinsi_11.readFeatures(json_BatasProvinsi_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_11.addFeatures(features_BatasProvinsi_11);
var lyr_BatasProvinsi_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_11, 
                style: style_BatasProvinsi_11,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_11.png" /> Batas Provinsi'
            });
var format_TitikPentingKampung_12 = new ol.format.GeoJSON();
var features_TitikPentingKampung_12 = format_TitikPentingKampung_12.readFeatures(json_TitikPentingKampung_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPentingKampung_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPentingKampung_12.addFeatures(features_TitikPentingKampung_12);
var lyr_TitikPentingKampung_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPentingKampung_12, 
                style: style_TitikPentingKampung_12,
                popuplayertitle: 'Titik Penting Kampung',
                interactive: true,
    title: 'Titik Penting Kampung<br />\
    <img src="styles/legend/TitikPentingKampung_12_0.png" /> Air Terjun Mambi<br />\
    <img src="styles/legend/TitikPentingKampung_12_1.png" /> Balai Kampung Aisandami<br />\
    <img src="styles/legend/TitikPentingKampung_12_2.png" /> Bukit Papisyowi<br />\
    <img src="styles/legend/TitikPentingKampung_12_3.png" /> Dermaga Kampung Aisandami<br />\
    <img src="styles/legend/TitikPentingKampung_12_4.png" /> Pulau Numamurem<br />\
    <img src="styles/legend/TitikPentingKampung_12_5.png" /> SD Inpres Aisandami<br />\
    <img src="styles/legend/TitikPentingKampung_12_6.png" /> SMP N Aisandami<br />\
    <img src="styles/legend/TitikPentingKampung_12_7.png" /> Sungai Woronggoni<br />\
    <img src="styles/legend/TitikPentingKampung_12_8.png" /> Tanjung Patah Hati<br />\
    <img src="styles/legend/TitikPentingKampung_12_9.png" /> Tanjung Tumbang Harapan<br />\
    <img src="styles/legend/TitikPentingKampung_12_10.png" /> Teluk Rindu<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_WorldImagery_1.setVisible(true);lyr_GoogleTerrainHybrid_2.setVisible(true);lyr_Hybrid_3.setVisible(true);lyr_Satelit_4.setVisible(true);lyr_JalanLokal_5.setVisible(true);lyr_JalanUtama_6.setVisible(true);lyr_BG_7.setVisible(true);lyr_BatasDesa_8.setVisible(true);lyr_BatasKecamatan_9.setVisible(true);lyr_BatasKabupaten_10.setVisible(true);lyr_BatasProvinsi_11.setVisible(true);lyr_TitikPentingKampung_12.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_WorldImagery_1,lyr_GoogleTerrainHybrid_2,lyr_Hybrid_3,lyr_Satelit_4,lyr_JalanLokal_5,lyr_JalanUtama_6,lyr_BG_7,lyr_BatasDesa_8,lyr_BatasKecamatan_9,lyr_BatasKabupaten_10,lyr_BatasProvinsi_11,lyr_TitikPentingKampung_12];
lyr_JalanLokal_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'bridge': 'bridge', 'import': 'import', 'layer': 'layer', 'waterway': 'waterway', 'ford': 'ford', 'surface': 'surface', 'highway': 'highway', 'man_made': 'man_made', 'boundary': 'boundary', 'admin_level': 'admin_level', 'wikidata': 'wikidata', 'name': 'name', 'natural': 'natural', });
lyr_JalanUtama_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'bridge': 'bridge', 'import': 'import', 'layer': 'layer', 'waterway': 'waterway', 'ford': 'ford', 'surface': 'surface', 'highway': 'highway', 'man_made': 'man_made', 'boundary': 'boundary', 'admin_level': 'admin_level', 'wikidata': 'wikidata', 'name': 'name', 'natural': 'natural', });
lyr_BG_7.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasDesa_8.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_9.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_11.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPentingKampung_12.set('fieldAliases', {'fid': 'fid', 'Nama Tempat': 'Nama Tempat', 'Foto': 'Foto', });
lyr_JalanLokal_5.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'bridge': '', 'import': '', 'layer': '', 'waterway': '', 'ford': '', 'surface': '', 'highway': '', 'man_made': '', 'boundary': '', 'admin_level': '', 'wikidata': '', 'name': '', 'natural': '', });
lyr_JalanUtama_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'bridge': '', 'import': '', 'layer': '', 'waterway': '', 'ford': '', 'surface': '', 'highway': '', 'man_made': '', 'boundary': '', 'admin_level': '', 'wikidata': '', 'name': '', 'natural': '', });
lyr_BG_7.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasDesa_8.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_9.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_11.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPentingKampung_12.set('fieldImages', {'fid': 'TextEdit', 'Nama Tempat': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_JalanLokal_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'bridge': 'no label', 'import': 'no label', 'layer': 'no label', 'waterway': 'no label', 'ford': 'no label', 'surface': 'no label', 'highway': 'no label', 'man_made': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'wikidata': 'no label', 'name': 'no label', 'natural': 'no label', });
lyr_JalanUtama_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'bridge': 'no label', 'import': 'no label', 'layer': 'no label', 'waterway': 'no label', 'ford': 'no label', 'surface': 'no label', 'highway': 'no label', 'man_made': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'wikidata': 'no label', 'name': 'no label', 'natural': 'no label', });
lyr_BG_7.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'METADATA': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'UUPP': 'no label', });
lyr_BatasDesa_8.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'hidden field', });
lyr_BatasKecamatan_9.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_11.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPentingKampung_12.set('fieldLabels', {'fid': 'hidden field', 'Nama Tempat': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_TitikPentingKampung_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});