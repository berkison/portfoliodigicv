import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';

// Font kaydı (Public klasöründen)
Font.register({
  family: 'Roboto',
  fonts: [
    { src: '/fonts/Roboto-Regular.ttf', fontWeight: 400 },
    { src: '/fonts/Roboto-Bold.ttf', fontWeight: 700 }
  ],
});

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Roboto',
  },
  // SOL KOLON
  leftColumn: {
    width: '35%',
    backgroundColor: '#373d48',
    color: '#FFF',
    padding: 20,
    alignItems: 'flex-start',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    alignSelf: 'center',
    objectFit: 'cover'
  },
  sectionTitleLeft: {
    fontSize: 14,
    fontWeight: 700,
    borderBottomWidth: 1,
    borderBottomColor: '#6c757d',
    paddingBottom: 5,
    marginBottom: 10,
    marginTop: 20,
    width: '100%',
    textTransform: 'uppercase'
  },
  leftTextLabel: {
    fontSize: 10,
    color: '#aab0b7',
    marginTop: 5,
    fontWeight: 700,
  },
  leftTextValue: {
    fontSize: 10,
    color: '#FFF',
    marginBottom: 2,
    fontWeight: 400,
  },
  
  // SAĞ KOLON
  rightColumn: {
    width: '65%',
    padding: 30,
    paddingTop: 40,
  },
  headerName: {
    fontSize: 28,
    color: '#373d48',
    fontWeight: 700,
    marginBottom: 5,
  },
  jobTitleHeader: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  summary: {
    fontSize: 10,
    color: '#555',
    lineHeight: 1.5,
    marginBottom: 20,
    fontWeight: 400,
  },
  sectionTitleRight: {
    fontSize: 16,
    color: '#373d48',
    fontWeight: 700,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
    marginBottom: 10,
    marginTop: 15,
  },
  jobItem: {
    marginBottom: 15,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: '#373d48',
  },
  jobDate: {
    fontSize: 10,
    color: '#888',
  },
  companyName: {
    fontSize: 10,
    color: '#555',
    marginBottom: 4,
  },
  jobDescription: {
    fontSize: 10,
    color: '#555',
    lineHeight: 1.4,
  },
  
  // SKILLS BAR
  skillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    justifyContent: 'space-between',
  },
  skillName: {
    fontSize: 10,
    color: '#373d48',
    width: '40%',
    fontWeight: 700,
  },
  progressBarBg: {
    width: '55%',
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 3,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#373d48',
    borderRadius: 3,
  },
});

const SkillBar = ({ name, percent }) => (
  <View style={styles.skillContainer}>
    <Text style={styles.skillName}>{name}</Text>
    <View style={styles.progressBarBg}>
      <View style={{ ...styles.progressBarFill, width: `${percent}%` }} />
    </View>
  </View>
);

const ResumePDF = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* SOL TARAF */}
      <View style={styles.leftColumn}>
        {data.image && <Image src={data.image} style={styles.profileImage} />}
        
        <View style={styles.sectionTitleLeft}><Text>Kişisel Bilgiler</Text></View>
        
        <Text style={styles.leftTextLabel}>Telefon</Text>
        <Text style={styles.leftTextValue}>{data.phone || "Belirtilmedi"}</Text>
        
        <Text style={styles.leftTextLabel}>Email</Text>
        <Text style={styles.leftTextValue}>{data.email || "Belirtilmedi"}</Text>

        <Text style={styles.leftTextLabel}>Adres</Text>
        <Text style={styles.leftTextValue}>{data.address || "Belirtilmedi"}</Text>

        <Text style={styles.leftTextLabel}>LinkedIn</Text>
        <Text style={styles.leftTextValue}>{data.linkedin || "Belirtilmedi"}</Text>

        {/* DİLLER (Dinamik ve Boş Kontrollü) */}
        {data.languages && data.languages.length > 0 && (
          <>
            <View style={styles.sectionTitleLeft}><Text>Diller</Text></View>
            {data.languages.map((lang, i) => (
              <View key={i} style={{flexDirection: 'row', justifyContent:'space-between', width:'100%', marginBottom: 2}}>
                <Text style={styles.leftTextValue}>{lang.name}</Text>
                <Text style={{...styles.leftTextValue, color: '#ccc', fontSize: 9}}>{lang.level}</Text>
              </View>
            ))}
          </>
        )}
      </View>

      {/* SAĞ TARAF */}
      <View style={styles.rightColumn}>
        <Text style={styles.headerName}>{data.name}</Text>
        <Text style={styles.jobTitleHeader}>{data.jobTitle}</Text> 
        <Text style={styles.summary}>{data.summary}</Text>

        <Text style={styles.sectionTitleRight}>İş Deneyimi</Text>
        {data.experiences && data.experiences.length > 0 ? (
          data.experiences.map((exp, i) => (
            <View key={i} style={styles.jobItem}>
              <View style={styles.jobHeader}>
                <Text style={styles.jobTitle}>{exp.position}</Text>
                <Text style={styles.jobDate}>{exp.date}</Text>
              </View>
              <Text style={styles.companyName}>{exp.company}</Text>
              <Text style={styles.jobDescription}>{exp.description}</Text>
            </View>
          ))
        ) : <Text style={styles.jobDescription}>Kayıtlı deneyim bulunamadı.</Text>}

        <Text style={styles.sectionTitleRight}>Yetenekler</Text>
        {data.skills && data.skills.length > 0 ? (
          data.skills.map((skill, i) => (
            <SkillBar key={i} name={skill.name} percent={skill.percent} />
          ))
        ) : <Text style={styles.jobDescription}>Kayıtlı yetenek bulunamadı.</Text>}

        {/* REFERANSLAR (Statik Yazı Kaldırıldı, Dinamik Yapıldı) */}
        <Text style={styles.sectionTitleRight}>Referanslar</Text>
        <View style={styles.jobItem}>
            <Text style={{fontSize: 11, fontWeight: 700, color: '#373d48'}}>
              {data.referenceName || "Talep üzerine verilecektir."}
            </Text>
            {data.referenceContact && (
              <Text style={styles.jobDescription}>{data.referenceContact}</Text>
            )}
        </View>

      </View>
    </Page>
  </Document>
);

export default ResumePDF;