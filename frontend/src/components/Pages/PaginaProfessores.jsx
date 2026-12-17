import { useEffect, useState } from 'react';
import {
  Button,
  Card,
  Empty,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, FileAddOutlined } from '@ant-design/icons';
import {
  atualizarProfessor,
  criarProfessor,
  listarProfessores,
  removerProfessor,
} from '../../servicos/professorServico.js';
import { listarAlunos } from '../../servicos/alunoServico.js';
import { criarTreino, listarTreinosDoProfessor, removerTreino } from '../../servicos/treinoServico.js';
import { mascararCpf, somenteDigitos } from '../../utils/cpf.js';

const FORM_VAZIO = { cpf: '', nome: '', idade: null, especialidade: '', registro: '' };
const FORM_TREINO = { cpfAluno: undefined, exercicios: '', frequencia: 3 };
const { Title, Text } = Typography;

export default function PaginaProfessores() {
  const [professores, setProfessores] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [modalFormulario, setModalFormulario] = useState(false);
  const [professorEditando, setProfessorEditando] = useState(null);
  const [form] = Form.useForm();

  const [modalCriarTreino, setModalCriarTreino] = useState(false);
  const [professorDoTreino, setProfessorDoTreino] = useState(null);
  const [formTreino] = Form.useForm();

  const [modalTreinos, setModalTreinos] = useState(false);
  const [professorSelecionado, setProfessorSelecionado] = useState(null);
  const [treinos, setTreinos] = useState([]);
  const [carregandoTreinos, setCarregandoTreinos] = useState(false);

  async function carregarDados() {
    setCarregando(true);
    try {
      const [listaProfessores, listaAlunos] = await Promise.all([listarProfessores(), listarAlunos()]);
      setProfessores(listaProfessores);
      setAlunos(listaAlunos);
    } catch (erro) {
      message.error(erro.message || 'Não foi possível carregar os dados.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function abrirCadastro(professor = null) {
    setProfessorEditando(professor);
    form.setFieldsValue(professor ? {
      cpf: mascararCpf(professor.cpf),
      nome: professor.nome,
      idade: professor.idade,
      especialidade: professor.especialidade,
      registro: professor.registro,
    } : FORM_VAZIO);
    setModalFormulario(true);
  }

  function fecharCadastro() {
    setModalFormulario(false);
    setProfessorEditando(null);
    form.resetFields();
  }

  async function salvarProfessor(valores) {
    try {
      const dados = { ...valores, cpf: somenteDigitos(valores.cpf) };
      if (professorEditando) {
        await atualizarProfessor(professorEditando.cpf, dados);
        message.success('Professor atualizado.');
      } else {
        await criarProfessor(dados);
        message.success('Professor cadastrado.');
      }
      fecharCadastro();
      await carregarDados();
    } catch (erro) {
      message.error(erro.message || 'Não foi possível salvar o professor.');
    }
  }

  async function excluirProfessor(professor) {
    try {
      await removerProfessor(professor.cpf);
      message.success('Professor excluído.');
      await carregarDados();
    } catch (erro) {
      message.error(erro.message || 'Não foi possível excluir o professor.');
    }
  }

  function abrirCriacaoTreino(professor) {
    setProfessorDoTreino(professor);
    formTreino.setFieldsValue(FORM_TREINO);
    setModalCriarTreino(true);
  }

  async function salvarTreino(valores) {
    try {
      await criarTreino({ ...valores, cpfProfessor: professorDoTreino.cpf });
      message.success('Treino criado e vinculado ao aluno.');
      setModalCriarTreino(false);
      formTreino.resetFields();
      await carregarDados();
      if (modalTreinos && professorSelecionado?.cpf === professorDoTreino.cpf) {
        setTreinos(await listarTreinosDoProfessor(professorDoTreino.cpf));
      }
    } catch (erro) {
      message.error(erro.message || 'Não foi possível criar o treino.');
    }
  }

  async function abrirTreinos(professor) {
    setProfessorSelecionado(professor);
    setModalTreinos(true);
    setCarregandoTreinos(true);
    try {
      setTreinos(await listarTreinosDoProfessor(professor.cpf));
    } catch (erro) {
      setTreinos([]);
      message.error(erro.message || 'Não foi possível carregar os treinos.');
    } finally {
      setCarregandoTreinos(false);
    }
  }

  async function excluirTreino(treino) {
    try {
      await removerTreino(treino.id);
      message.success('Treino removido.');
      setTreinos(await listarTreinosDoProfessor(professorSelecionado.cpf));
      await carregarDados();
    } catch (erro) {
      message.error(erro.message || 'Não foi possível remover o treino.');
    }
  }

  const colunasTreinos = [
    { title: 'Nº', dataIndex: 'numero', key: 'numero', width: 70, render: (v) => v ?? '—' },
    { title: 'Aluno', dataIndex: 'nomeAluno', key: 'nomeAluno' },
    {
      title: 'Exercícios', dataIndex: 'exercicios', key: 'exercicios',
      render: (lista = []) => <Space wrap>{lista.map((item, i) => <Tag key={`${item}-${i}`}>{item}</Tag>)}</Space>,
    },
    { title: 'Frequência', dataIndex: 'frequencia', key: 'frequencia', render: (v) => `${v}x por semana`, width: 150 },
    {
      title: 'Ações', key: 'acoes', width: 100,
      render: (_, treino) => (
        <Popconfirm title="Remover este treino?" description="O treino também deixará de aparecer para o aluno." onConfirm={() => excluirTreino(treino)} okText="Remover" cancelText="Cancelar">
          <Button danger type="text" icon={<DeleteOutlined />} aria-label="Remover treino" />
        </Popconfirm>
      ),
    },
  ];

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome', sorter: (a, b) => a.nome.localeCompare(b.nome) },
    { title: 'CPF', dataIndex: 'cpf', key: 'cpf', render: mascararCpf },
    { title: 'Idade', dataIndex: 'idade', key: 'idade', width: 90 },
    { title: 'Especialidade', dataIndex: 'especialidade', key: 'especialidade' },
    { title: 'Registro', dataIndex: 'registro', key: 'registro' },
    {
      title: 'Ações', key: 'acoes', width: 300,
      render: (_, professor) => (
        <Space wrap>
          <Button type="text" icon={<EditOutlined />} onClick={() => abrirCadastro(professor)}>Editar</Button>
          <Button type="text" icon={<FileAddOutlined />} onClick={() => abrirCriacaoTreino(professor)}>Criar treino</Button>
          <Button type="text" icon={<EyeOutlined />} onClick={() => abrirTreinos(professor)}>Ver treinos</Button>
          <Popconfirm title={`Excluir ${professor.nome}?`} description="Professores que possuem treinos não podem ser excluídos." onConfirm={() => excluirProfessor(professor)} okText="Excluir" cancelText="Cancelar">
            <Button danger type="text" icon={<DeleteOutlined />}>Excluir</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <section className="pagina-crud">
      <div className="cabecalho-pagina">
        <div>
          <Title level={2}>Professores</Title>
          <Text type="secondary">Gerencie os professores e os treinos que cada um prescreveu.</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => abrirCadastro()}>Novo professor</Button>
      </div>

      <Card>
        <Table rowKey="cpf" columns={colunas} dataSource={professores} loading={carregando} pagination={{ pageSize: 8, showSizeChanger: true }} locale={{ emptyText: <Empty description="Nenhum professor cadastrado" /> }} scroll={{ x: 1100 }} />
      </Card>

      <Modal title={professorEditando ? 'Editar professor' : 'Cadastrar professor'} open={modalFormulario} onCancel={fecharCadastro} onOk={() => form.submit()} okText="Salvar" cancelText="Cancelar" destroyOnHidden>
        <Form form={form} layout="vertical" initialValues={FORM_VAZIO} onFinish={salvarProfessor}>
          <Form.Item label="CPF" name="cpf" rules={[{ required: true, message: 'Informe o CPF.' }, { validator: (_, v) => !v || somenteDigitos(v).length === 11 ? Promise.resolve() : Promise.reject(new Error('O CPF deve ter 11 dígitos.')) }]}>
            <Input placeholder="000.000.000-00" maxLength={14} disabled={Boolean(professorEditando)} onChange={(e) => form.setFieldValue('cpf', mascararCpf(somenteDigitos(e.target.value).slice(0, 11)))} />
          </Form.Item>
          <Form.Item label="Nome" name="nome" rules={[{ required: true, whitespace: true, message: 'Informe o nome.' }]}><Input maxLength={100} /></Form.Item>
          <Form.Item label="Idade" name="idade" rules={[{ required: true, message: 'Informe a idade.' }, { type: 'number', min: 1, max: 120, message: 'A idade deve estar entre 1 e 120.' }]}><InputNumber min={1} max={120} style={{ width: '100%' }} /></Form.Item>
          <Form.Item label="Especialidade" name="especialidade" rules={[{ required: true, whitespace: true, message: 'Informe a especialidade.' }]}><Input placeholder="Ex.: musculação" maxLength={100} /></Form.Item>
          <Form.Item label="Registro" name="registro" rules={[{ required: true, whitespace: true, message: 'Informe o registro profissional.' }]}><Input placeholder="Ex.: CREF 000000-G/DF" maxLength={60} /></Form.Item>
        </Form>
      </Modal>

      <Modal title={`Criar treino — ${professorDoTreino?.nome ?? ''}`} open={modalCriarTreino} onCancel={() => setModalCriarTreino(false)} onOk={() => formTreino.submit()} okText="Criar treino" cancelText="Cancelar" destroyOnHidden>
        <Form form={formTreino} layout="vertical" initialValues={FORM_TREINO} onFinish={salvarTreino}>
          <Form.Item label="Aluno" name="cpfAluno" rules={[{ required: true, message: 'Selecione o aluno.' }]}>
            <Select showSearch optionFilterProp="label" placeholder="Selecione o aluno" options={alunos.map((aluno) => ({ value: aluno.cpf, label: `${aluno.nome} — ${mascararCpf(aluno.cpf)}` }))} />
          </Form.Item>
          <Form.Item label="Exercícios" name="exercicios" rules={[{ required: true, whitespace: true, message: 'Informe pelo menos um exercício.' }]} extra="Digite um exercício por linha.">
            <Input.TextArea rows={5} placeholder={'Agachamento\nSupino\nRemada'} maxLength={2000} />
          </Form.Item>
          <Form.Item label="Frequência semanal" name="frequencia" rules={[{ required: true, message: 'Informe a frequência.' }]}>
            <InputNumber min={1} max={7} style={{ width: '100%' }} addonAfter="vezes por semana" />
          </Form.Item>
          {alunos.length === 0 && <Text type="warning">Cadastre pelo menos um aluno antes de criar um treino.</Text>}
        </Form>
      </Modal>

      <Modal title={`Treinos de ${professorSelecionado?.nome ?? 'professor'}`} open={modalTreinos} onCancel={() => setModalTreinos(false)} footer={<Button onClick={() => setModalTreinos(false)}>Fechar</Button>} width={900} destroyOnHidden>
        <Table rowKey="id" columns={colunasTreinos} dataSource={treinos} loading={carregandoTreinos} pagination={false} locale={{ emptyText: <Empty description="Este professor ainda não prescreveu treinos." /> }} scroll={{ x: 700 }} />
      </Modal>
    </section>
  );
}
