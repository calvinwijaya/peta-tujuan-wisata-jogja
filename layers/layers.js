ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([427631.925202, 9136029.141827, 435052.790581, 9140316.031237]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatasAdministrasiKecamatan_1 = new ol.format.GeoJSON();
var features_BatasAdministrasiKecamatan_1 = format_BatasAdministrasiKecamatan_1.readFeatures(json_BatasAdministrasiKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_BatasAdministrasiKecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKecamatan_1.addFeatures(features_BatasAdministrasiKecamatan_1);
var lyr_BatasAdministrasiKecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKecamatan_1,
maxResolution:28.00446615226196,
 
                style: style_BatasAdministrasiKecamatan_1,
                popuplayertitle: 'Batas Administrasi Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasAdministrasiKecamatan_1.png" /> Batas Administrasi Kecamatan'
            });
var format_Jalan_2 = new ol.format.GeoJSON();
var features_Jalan_2 = format_Jalan_2.readFeatures(json_Jalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Jalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_2.addFeatures(features_Jalan_2);
var lyr_Jalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_2,
maxResolution:28.00446615226196,
 
                style: style_Jalan_2,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_2.png" /> Jalan'
            });
var format_TujuanWisata_3 = new ol.format.GeoJSON();
var features_TujuanWisata_3 = format_TujuanWisata_3.readFeatures(json_TujuanWisata_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_TujuanWisata_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TujuanWisata_3.addFeatures(features_TujuanWisata_3);
var lyr_TujuanWisata_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TujuanWisata_3,
maxResolution:28.00446615226196,
 
                style: style_TujuanWisata_3,
                popuplayertitle: 'Tujuan Wisata',
                interactive: true,
    title: 'Tujuan Wisata<br />\
    <img src="styles/legend/TujuanWisata_3_0.png" /> Belanja/ Kuliner<br />\
    <img src="styles/legend/TujuanWisata_3_1.png" /> Budaya<br />\
    <img src="styles/legend/TujuanWisata_3_2.png" /> Kampung Wisata<br />\
    <img src="styles/legend/TujuanWisata_3_3.png" /> Landmark<br />\
    <img src="styles/legend/TujuanWisata_3_4.png" /> Pendidikan/ Buatan<br />\
    <img src="styles/legend/TujuanWisata_3_5.png" /> Religi<br />\
    <img src="styles/legend/TujuanWisata_3_6.png" /> Sejarah<br />\
    <img src="styles/legend/TujuanWisata_3_7.png" /> Transportasi<br />' });
var group_Basemap = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,],
                                fold: 'open',
                                title: 'Basemap'});

lyr_GoogleSatellite_0.setVisible(true);lyr_BatasAdministrasiKecamatan_1.setVisible(true);lyr_Jalan_2.setVisible(true);lyr_TujuanWisata_3.setVisible(true);
var layersList = [group_Basemap,lyr_BatasAdministrasiKecamatan_1,lyr_Jalan_2,lyr_TujuanWisata_3];
lyr_BatasAdministrasiKecamatan_1.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'objectid_1': 'objectid_1', 'objectid': 'objectid', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kdbbps': 'kdbbps', 'kdcbps': 'kdcbps', 'kdcpum': 'kdcpum', 'kdpbps': 'kdpbps', 'kdpkab': 'kdpkab', 'kdppum': 'kdppum', 'luaswh': 'luaswh', 'tipadm': 'tipadm', 'wadmkc': 'wadmkc', 'wadmkk': 'wadmkk', 'wadmpr': 'wadmpr', 'wiadkd': 'wiadkd', 'shape_leng': 'shape_leng', 'shape_le_1': 'shape_le_1', 'shape_area': 'shape_area', 'namobj': 'namobj', });
lyr_Jalan_2.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'namrjl': 'namrjl', 'konrjl': 'konrjl', 'matrjl': 'matrjl', 'fgsrjl': 'fgsrjl', 'utkrjl': 'utkrjl', 'tolrjl': 'tolrjl', 'wlyrjl': 'wlyrjl', 'autrjl': 'autrjl', 'klsrjl': 'klsrjl', 'spcrjl': 'spcrjl', 'jparjl': 'jparjl', 'arhrjl': 'arhrjl', 'starjl': 'starjl', 'kllrjl': 'kllrjl', 'medrjl': 'medrjl', 'locrjl': 'locrjl', 'jarrjl': 'jarrjl', 'fcode': 'fcode', 'remark': 'remark', 'srs_id': 'srs_id', 'lcode': 'lcode', 'metadata': 'metadata', 'shape_leng': 'shape_leng', });
lyr_TujuanWisata_3.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'altitudemo': 'altitudemo', 'fid': 'fid', 'id': 'id', 'dtw': 'Nama', 'kategori': 'kategori', 'alamat': 'alamat', 'media': 'media', 'Dokumen': 'Dokumen', });
lyr_BatasAdministrasiKecamatan_1.set('fieldImages', {'ogc_fid': 'Hidden', 'objectid_1': 'Hidden', 'objectid': 'Hidden', 'fcode': 'Hidden', 'remark': 'Hidden', 'metadata': 'Hidden', 'srs_id': 'Hidden', 'kdbbps': 'Hidden', 'kdcbps': 'Hidden', 'kdcpum': 'Hidden', 'kdpbps': 'Hidden', 'kdpkab': 'Hidden', 'kdppum': 'Hidden', 'luaswh': 'Hidden', 'tipadm': 'Hidden', 'wadmkc': 'TextEdit', 'wadmkk': 'TextEdit', 'wadmpr': 'TextEdit', 'wiadkd': 'Range', 'shape_leng': 'Hidden', 'shape_le_1': 'Hidden', 'shape_area': 'Hidden', 'namobj': 'Hidden', });
lyr_Jalan_2.set('fieldImages', {'ogc_fid': 'Hidden', 'namrjl': 'Hidden', 'konrjl': 'Hidden', 'matrjl': 'Hidden', 'fgsrjl': 'Hidden', 'utkrjl': 'Hidden', 'tolrjl': 'Hidden', 'wlyrjl': 'Hidden', 'autrjl': 'Hidden', 'klsrjl': 'Hidden', 'spcrjl': 'Hidden', 'jparjl': 'Hidden', 'arhrjl': 'Hidden', 'starjl': 'Hidden', 'kllrjl': 'Hidden', 'medrjl': 'Hidden', 'locrjl': 'Hidden', 'jarrjl': 'Hidden', 'fcode': 'Hidden', 'remark': 'TextEdit', 'srs_id': 'Hidden', 'lcode': 'Hidden', 'metadata': 'Hidden', 'shape_leng': 'Hidden', });
lyr_TujuanWisata_3.set('fieldImages', {'ogc_fid': 'Hidden', 'altitudemo': 'Hidden', 'fid': 'Hidden', 'id': 'Hidden', 'dtw': 'TextEdit', 'kategori': 'TextEdit', 'alamat': 'Hidden', 'media': 'ExternalResource', 'Dokumen': '', });
lyr_BatasAdministrasiKecamatan_1.set('fieldLabels', {'wadmkc': 'no label', 'wadmkk': 'no label', 'wadmpr': 'no label', 'wiadkd': 'no label', });
lyr_Jalan_2.set('fieldLabels', {'remark': 'no label', });
lyr_TujuanWisata_3.set('fieldLabels', {'dtw': 'no label', 'kategori': 'hidden field', 'media': 'no label', 'Dokumen': 'no label', });
lyr_TujuanWisata_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});